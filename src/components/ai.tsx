"use client";

import { Section } from "@/src/components/section";
import { useLanguage } from "@/src/components/language-provider";

export const Ai = () => {
  const { t } = useLanguage();

  return (
    <Section id="ai" title={t.ai.title}>
      <div className="grid gap-10 md:grid-cols-3">
        {t.ai.items.map((item) => (
          <div key={item.title}>
            <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};
