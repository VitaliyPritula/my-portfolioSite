"use client";

import { useLanguage } from "@/src/components/language-provider";
import { Section } from "@/src/components/section";

// Setting expectations before the start makes the rest of the offer more credible.
export const NotFor = () => {
  const { t } = useLanguage();

  return (
    <Section id="not-for" title={t.notFor.title}>
      <ul className="grid max-w-3xl gap-4">
        {t.notFor.items.map((item) => (
          <li key={item} className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
            <span aria-hidden className="mt-0.5 font-semibold text-muted">
              ✓
            </span>
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
};
