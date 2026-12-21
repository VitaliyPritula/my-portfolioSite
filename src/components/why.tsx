"use client";

import { Section } from "@/src/components/section";
import { useLanguage } from "@/src/components/language-provider";

export const Why = () => {
  const { t } = useLanguage();

  return (
    <Section id="why" title={t.why.title} tone="tinted">
      <div className="grid gap-10 md:grid-cols-3">
        {t.why.items.map((item) => (
          <div key={item.title}>
            <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};
