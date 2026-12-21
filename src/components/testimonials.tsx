"use client";

import { Section } from "@/src/components/section";
import { useLanguage } from "@/src/components/language-provider";

export const Testimonials = () => {
  const { t } = useLanguage();

  if (t.testimonials.items.length === 0) return null;

  return (
    <Section id="testimonials" title={t.testimonials.title}>
      <div className="grid gap-5 md:grid-cols-2">
        {t.testimonials.items.map((item) => (
          <figure key={item.author} className="rounded-2xl border border-line bg-surface p-7">
            <blockquote className="leading-relaxed">{item.quote}</blockquote>
            <figcaption className="mt-5 text-sm">
              <span className="font-semibold">{item.author}</span>
              <span className="text-muted"> · {item.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
};
