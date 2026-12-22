"use client";

import Link from "next/link";
import { Section } from "@/src/components/section";
import { useLanguage } from "@/src/components/language-provider";
import { caseSlugs } from "@/lib/cases";

export const Services = () => {
  const { t, lang } = useLanguage();
  const workBase = lang === "en" ? "/en/work" : "/work";

  return (
    <Section id="services" title={t.services.title} lead={t.services.lead}>
      <div className="grid gap-5 md:grid-cols-2">
        {t.services.items.map((service) => (
          <article
            key={service.title}
            className="flex flex-col rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-ink"
          >
            <h3 className="text-xl font-semibold tracking-tight">{service.title}</h3>
            <p className="mt-3 text-lg font-semibold text-accent">{service.price}</p>
            <p className="mt-2 text-sm text-muted">
              <span className="font-medium text-ink">{t.services.forWhom}:</span> {service.forWhom}
            </p>
            {service.example !== undefined && (
              <p className="mt-2 text-sm text-muted">
                <span className="font-medium text-ink">{t.services.example}:</span>{" "}
                <Link
                  href={`${workBase}/${caseSlugs[service.example] ?? ""}`}
                  className="text-accent underline-offset-4 hover:underline"
                >
                  {t.work.items[service.example]?.name}
                </Link>
              </p>
            )}
            <p className="mt-5 text-xs font-medium uppercase tracking-wider text-accent">
              {t.services.youGet}
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed">
              {service.you.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
};
