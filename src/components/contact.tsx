"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/src/components/language-provider";
import { contacts } from "@/lib/content";

const secondaryLinks = [
  { label: "GitHub", href: contacts.github },
  { label: "LinkedIn", href: contacts.linkedin },
] as const;

const fieldClass =
  "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-colors focus:border-white/60 focus:bg-white/10";

const labelClass = "mb-2 block text-xs font-medium uppercase tracking-wider text-white/60";

export const Contact = () => {
  const { t } = useLanguage();
  const { form } = t.contact;
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    setStatus("sending");

    const data = new FormData(formElement);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const brief = {
      name: value("name"),
      contact: value("contact"),
      type: value("type"),
      budget: value("budget"),
      deadline: value("deadline"),
      details: value("details"),
      website: value("website"),
    };

    try {
      const response = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(brief),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) {
        throw new Error("Failed to send brief");
      }

      formElement.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-16 px-5 py-20 md:grid-cols-2 md:py-28">
        <div>
          <h2 className="max-w-xl text-3xl font-semibold tracking-tight md:text-5xl">
            {t.contact.title}
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">{t.contact.text}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={contacts.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-ink transition-opacity hover:opacity-90"
            >
              {t.contact.telegram}
            </a>
            <a
              href={`mailto:${contacts.email}`}
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-medium transition-colors hover:border-white"
            >
              {t.contact.email}
            </a>
          </div>

          <p className="mt-5 text-sm text-white/60">
            {contacts.email} · {t.contact.note}
          </p>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="text-base font-semibold tracking-tight">{t.contact.start.title}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {t.contact.start.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/60" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {t.contact.stack.map((tech) => (
              <li key={tech} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex gap-6 text-sm text-white/70">
            {secondaryLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={onSubmit} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
          <h3 className="text-xl font-semibold tracking-tight">{form.title}</h3>

          <div className="mt-6 grid gap-5">
            <div>
              <label htmlFor="brief-name" className={labelClass}>
                {form.name}
              </label>
              <input
                id="brief-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder={form.placeholders.name}
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="brief-contact" className={labelClass}>
                {form.labels.contact}
              </label>
              <input
                id="brief-contact"
                name="contact"
                type="text"
                required
                placeholder={form.placeholders.contact}
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="brief-type" className={labelClass}>
                {form.type}
              </label>
              <select id="brief-type" name="type" required defaultValue="" className={`${fieldClass} appearance-none`}>
                <option value="" disabled className="text-ink">
                  —
                </option>
                {t.services.items.map((service) => (
                  <option key={service.title} value={service.title} className="text-ink">
                    {service.title}
                  </option>
                ))}
                <option value={form.auditOption} className="text-ink">
                  {form.auditOption}
                </option>
              </select>
            </div>

            <div>
              <label htmlFor="brief-budget" className={labelClass}>
                {form.budget}
              </label>
              <select id="brief-budget" name="budget" defaultValue="" className={`${fieldClass} appearance-none`}>
                <option value="" disabled className="text-ink">
                  —
                </option>
                {form.budgetOptions.map((option) => (
                  <option key={option} value={option} className="text-ink">
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="brief-details" className={labelClass}>
                {form.details}
              </label>
              <textarea
                id="brief-details"
                name="details"
                required
                rows={4}
                placeholder={form.placeholders.details}
                className={`${fieldClass} resize-y`}
              />
            </div>

            <div>
              <label htmlFor="brief-deadline" className={labelClass}>
                {form.deadline}
              </label>
              <input
                id="brief-deadline"
                name="deadline"
                type="text"
                placeholder={form.placeholders.deadline}
                className={fieldClass}
              />
            </div>

            <div aria-hidden="true" className="hidden">
              <label htmlFor="brief-website">Website</label>
              <input id="brief-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "sending" ? "..." : `${form.submit} →`}
            </button>
            {status === "sent" ? (
              <p role="status" className="text-sm leading-relaxed text-emerald-300">
                {form.sent}
              </p>
            ) : status === "error" ? (
              <p role="alert" className="text-sm leading-relaxed text-red-300">
                {form.error}
              </p>
            ) : (
              <p className="text-xs leading-relaxed text-white/50">{form.hint}</p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};
