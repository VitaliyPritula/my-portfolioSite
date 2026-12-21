import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { contacts } from "@/lib/content";

type Brief = {
  name: string;
  contact: string;
  type: string;
  deadline: string;
  details: string;
};

const LIMITS: Record<keyof Brief, number> = {
  name: 100,
  contact: 150,
  type: 150,
  deadline: 150,
  details: 4000,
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
  const deadline = readText(source.deadline, "deadline") ?? "—";
  if (!name || !contact || !type || !details) return null;
  return { name, contact, type, deadline, details };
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
  const brief = parseBrief(await request.json().catch(() => null));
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
    `Термін: ${brief.deadline}`,
    "",
    "Опис:",
    brief.details,
  ].join("\n");

  try {
    await createTransport().sendMail({
      from: `"Заявка з сайту" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO ?? contacts.email,
      replyTo: brief.contact.includes("@") ? brief.contact : undefined,
      subject: `Заявка з сайту: ${brief.type}`,
      text,
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "send-failed" }, { status: 502 });
  }
}
