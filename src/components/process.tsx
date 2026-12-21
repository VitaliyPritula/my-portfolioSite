"use client";

import { Section } from "@/src/components/section";
import { useLanguage } from "@/src/components/language-provider";

export const Process = () => {
  const { t } = useLanguage();

  return (
    <Section id="process" title={t.process.title} tone="tinted">
      <ol className="grid gap-10 md:grid-cols-3">
        {t.process.items.map((step) => (
          <li key={step.title} className="border-t border-ink pt-5">
            <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
};
