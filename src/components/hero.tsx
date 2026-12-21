"use client";

import { useLanguage } from "@/src/components/language-provider";

type HeroItem = { title: string; forWhom: string };

const HeroCard = ({ label, items }: { label: string; items: HeroItem[] }) => (
  <div className="relative rounded-3xl border border-line bg-surface/80 p-6 shadow-2xl shadow-accent/10 backdrop-blur md:p-8">
    <div className="flex items-center justify-between">
      <span className="text-xs font-medium uppercase tracking-widest text-muted">{label}</span>
      <span className="flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
        <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
        Online
      </span>
    </div>
    <ul className="mt-6 divide-y divide-line">
      {items.map((item, index) => (
        <li key={item.title}>
          <a href="#services" className="group flex items-start gap-4 py-4 first:pt-0 last:pb-0">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-semibold text-white">
              {index + 1}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold tracking-tight transition-colors group-hover:text-accent">
                {item.title}
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">{item.forWhom}</span>
            </span>
            <span aria-hidden className="mt-1 text-muted transition-transform group-hover:translate-x-1">→</span>
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export const Hero = () => {
  const { t, lang } = useLanguage();

  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-40 -z-10 mx-auto h-[38rem] max-w-5xl opacity-70 blur-3xl">
        <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-indigo-300/50" />
        <div className="absolute right-1/4 top-24 h-80 w-80 rounded-full bg-cyan-200/60" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 pb-20 pt-20 md:grid-cols-[1.1fr_0.9fr] md:pb-28 md:pt-28">
        <div>
          <p className="mb-6 inline-flex items-center rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-medium text-accent">
            {t.hero.eyebrow}
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t.hero.text}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white shadow-lg shadow-accent/25 transition-transform hover:-translate-y-0.5"
            >
              {t.hero.primary}
            </a>
            <a
              href="#work"
              className="rounded-full border border-line bg-surface px-6 py-3 text-sm font-medium transition-colors hover:border-ink"
            >
              {t.hero.secondary}
            </a>
          </div>
        </div>

        <HeroCard label={lang === "uk" ? "Що я роблю" : "What I do"} items={t.services.items} />
      </div>

      <dl className="mx-auto grid max-w-6xl gap-6 border-t border-line px-5 py-8 sm:grid-cols-3">
        {t.hero.facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-xl font-semibold tracking-tight">{fact.value}</dt>
            <dd className="mt-1 text-sm text-muted">{fact.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
