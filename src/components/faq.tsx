"use client";

import { useLanguage } from "@/src/components/language-provider";
import { Section } from "@/src/components/section";

export const Faq = () => {
  const { t } = useLanguage();

  return (
    <Section id="faq" title={t.faq.title}>
      <div className="max-w-6xl divide-y divide-line border-y border-line">
        {t.faq.items.map((item) => (
          <details key={item.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
              {item.q}
              <span aria-hidden className="text-xl text-muted transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 leading-relaxed text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
};
