"use client";

import { Section } from "@/src/components/section";
import { useLanguage } from "@/src/components/language-provider";

export const About = () => {
  const { t } = useLanguage();

  return (
    <Section id="about" title={t.about.title}>
      <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-12">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/vitaliy.webp"
          alt={t.about.alt}
          width={400}
          height={400}
          loading="lazy"
          className="h-56 w-56 shrink-0 rounded-3xl border border-line object-cover"
        />
        <p className="max-w-xl text-lg leading-relaxed text-muted">{t.about.text}</p>
      </div>
    </Section>
  );
};
