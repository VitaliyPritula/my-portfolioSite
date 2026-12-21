import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { contacts } from "@/lib/content";

type Brief = {
  name: string;
  contact: string;
  type: string;
  budget: string;
  deadline: string;
  details: string;
};

const LIMITS: Record<keyof Brief, number> = {
  name: 100,
  contact: 150,
  type: 150,
  budget: 150,
  deadline: 150,
  details: 4000,
};

const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;

// shortcut: counts live in memory per server instance and reset on cold start; move to a shared store (e.g. Upstash Redis) if spam gets through.
const hits = new Map<string, { count: number; resetAt: number }>();

const isRateLimited = (ip: string, now = Date.now()) => {
  const entry = hits.get(ip);
  if (!entry || entry.resetAt < now) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
};

const readText = (value: unknown, key: keyof Brief): string | null => {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (trimmed.length === 0 || trimmed.length > LIMITS[key]) return null;
  return trimmed;
};

const parseBrief = (raw: unknown): Brief | null => {
  if (typeof raw !== "object" || raw === null) return null;
  const source = raw as Record<string, unknown>;
  const name = readText(source.name, "name");
  const contact = readText(source.contact, "contact");
  const type = readText(source.type, "type");
  const details = readText(source.details, "details");
  const budget = readText(source.budget, "budget") ?? "—";
  const deadline = readText(source.deadline, "deadline") ?? "—";
  if (!name || !contact || !type || !details) return null;
  return { name, contact, type, budget, deadline, details };
};

const createTransport = () =>
  nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS?.replace(/\s/g, ""),
    },
  });

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate-limited" }, { status: 429 });
  }

  const raw: unknown = await request.json().catch(() => null);

  // Honeypot: real users never fill the hidden "website" field. Bots get a fake success and stop retrying.
  if (typeof raw === "object" && raw !== null && (raw as { website?: unknown }).website) {
    return NextResponse.json({ ok: true });
  }

  const brief = parseBrief(raw);
  if (!brief) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return NextResponse.json({ ok: false, error: "not-configured" }, { status: 500 });
  }

  const appPassword = process.env.EMAIL_PASS.replace(/\s/g, "");
  if (appPassword.length !== 16) {
    return NextResponse.json({ ok: false, error: "invalid-app-password" }, { status: 500 });
  }

  const text = [
    `Імʼя: ${brief.name}`,
    `Контакт: ${brief.contact}`,
    `Тип задачі: ${brief.type}`,
    `Бюджет: ${brief.budget}`,
    `Термін: ${brief.deadline}`,
    "",
    "Опис:",
    brief.details,
  ].join("\n");

  try {
    const transport = createTransport();
    await transport.sendMail({
      from: `"Заявка з сайту" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO ?? contacts.email,
      replyTo: brief.contact.includes("@") ? brief.contact : undefined,
      subject: `Заявка з сайту: ${brief.type}`,
      text,
    });

    // Confirmation to the client, so they know the brief arrived. A failure here must not fail the request.
    if (brief.contact.includes("@")) {
      await transport
        .sendMail({
          from: `"Віталій Притула" <${process.env.EMAIL_USER}>`,
          to: brief.contact,
          subject: "Дякую, заявку отримано",
          text: [
            `Вітаю, ${brief.name}!`,
            "",
            "Дякую за заявку. Я отримав її і відповім протягом доби з уточненнями або оцінкою.",
            "",
            "Віталій Притула",
          ].join("\n"),
        })
        .catch(() => undefined);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "send-failed" }, { status: 502 });
  }
}
