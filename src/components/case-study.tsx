import Link from "next/link";
import { caseSlugs } from "@/lib/cases";
import { copy } from "@/lib/content-en";
import type { Lang } from "@/lib/content";

type CaseStudyProps = { lang: Lang; slug: string };

const labels = {
  uk: { back: "← Усі роботи", problem: "Задача", solution: "Що я зробив", result: "Результат", stack: "Стек", demo: "Демо", code: "Код", cta: "Обговорити схожий проєкт", home: "/", work: "/#work" },
  en: { back: "← All work", problem: "Challenge", solution: "What I did", result: "Result", stack: "Stack", demo: "Demo", code: "Code", cta: "Discuss a similar project", home: "/en", work: "/en#work" },
} as const;

export const findCase = (lang: Lang, slug: string) => {
  const index = caseSlugs.indexOf(slug as (typeof caseSlugs)[number]);
  return index === -1 ? null : (copy[lang].work.items[index] ?? null);
};

export const CaseStudy = ({ lang, slug }: CaseStudyProps) => {
  const project = findCase(lang, slug);
  if (!project) return null;
  const l = labels[lang];

  return (
    <main className="mx-auto max-w-3xl px-5 py-16 md:py-24">
      <Link href={l.work} className="text-sm font-medium text-accent hover:underline">
        {l.back}
      </Link>
      <div className="flex items-center flex-wrap justify-between">
        <div className="">
          <p className="mt-8 text-xs font-medium uppercase tracking-wider text-accent">{project.kind}</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">{project.name}</h1>

        </div>
        {project.demo || project.repo ? (
          <div className="mt-10 flex flex-wrap gap-3">
            {project.demo ? (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:border-ink">
                {l.demo} ↗
              </a>
            ) : null}
            {project.repo ? (
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:border-ink">
                {l.code} ↗
              </a>
            ) : null}
          </div>
        ) : null}
      </div>


      {project.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.image} alt={project.name} className="mt-10 w-full rounded-2xl border border-line" />
      ) : null}

      <section className="mt-12 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">{l.problem}</h2>
        <p className="leading-relaxed text-muted">{project.problem}</p>
      </section>

      <section className="mt-10 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">{l.solution}</h2>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed">
          {project.solution.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">{l.result}</h2>
        <p className="leading-relaxed">{project.result}</p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">{l.stack}</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech} className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
              {tech}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-16 rounded-3xl bg-ink p-8 text-white">
        <p className="mb-6 text-lg leading-relaxed">{project.fit}</p>
        <Link href={`${l.home}#contact`} className="inline-block rounded-full bg-white px-6 py-3 text-sm font-medium text-ink">
          {l.cta} →
        </Link>
      </div>
    </main>
  );
};

export const caseParams = () => caseSlugs.map((slug) => ({ slug }));
