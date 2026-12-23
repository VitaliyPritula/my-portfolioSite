"use client";

import { Section } from "@/src/components/section";
import type { Lang } from "@/lib/content";
import Link from "next/link";
import { caseSlugs } from "@/lib/cases";
import { useLanguage } from "@/src/components/language-provider";

const linkClass =
  "inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-1.5 text-sm font-medium transition-colors hover:border-ink";

const previewTones = [
  "from-indigo-500 via-blue-500 to-cyan-400",
  "from-violet-500 via-fuchsia-500 to-pink-400",
  "from-emerald-500 via-teal-500 to-sky-400",
  "from-amber-400 via-orange-500 to-rose-500",
] as const;

type PreviewProps = {
  name: string;
  image?: string;
  tone: string;
  label: string;
  href?: string;
};

const Preview = ({ name, image, tone, label, href }: PreviewProps) => {
  const content = (
    <>
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt={label} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-top" />
      ) : (
        <div
          role="img"
          aria-label={label}
          className={`flex aspect-[16/10] w-full flex-col justify-end bg-gradient-to-br ${tone} p-6 text-white`}
        >
          <span className="text-xs font-medium uppercase tracking-widest opacity-80">{label}</span>
          <span className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">{name}</span>
        </div>
      )}
    </>
  );

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-bg shadow-sm">
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label}: ${name}`}
          className="block transition-opacity hover:opacity-90"
        >
          {content}
        </a>
      ) : (
        content
      )}
    </div>
  );
};

const previewLabel = (lang: Lang) => (lang === "uk" ? "Превʼю проєкту" : "Project preview");

export const Work = () => {
  const { t, lang } = useLanguage();

  return (
    <Section id="work" title={t.work.title} lead={t.work.lead}>
      <div className="grid gap-6 md:grid-cols-2">
        {t.work.items.map((project, index) => (
          <article
            key={project.name}
            className="group flex flex-col rounded-3xl border border-line bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5 md:p-6"
          >
            <Preview
              name={project.name}
              image={project.image}
              tone={previewTones[index % previewTones.length] ?? previewTones[0]}
              label={previewLabel(lang)}
              href={project.demo}
            />

            <div className="flex flex-1 flex-col px-1 pt-6">
              <p className="text-xs font-medium uppercase tracking-wider text-accent">{project.kind}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">{project.name}</h3>

              <p className="mt-4 text-sm leading-relaxed text-muted">{project.problem}</p>
              <p className="mt-4 text-sm leading-relaxed">
                <span className="font-medium text-ink">{t.work.outcome}:</span> {project.result}
              </p>
              <p className="mt-4 text-sm font-medium text-accent">{project.fit}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <Link
                href={`${lang === "en" ? "/en" : ""}/work/${caseSlugs[index] ?? ""}`}
                className="mt-5 text-sm font-medium text-accent hover:underline"
              >
                {lang === "en" ? "Case study →" : "Детальніше →"}
              </Link>

              {project.demo || project.repo ? (
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.demo ? (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {t.work.demo} ↗
                    </a>
                  ) : null}
                  {project.repo ? (
                    <a href={project.repo} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {t.work.code} ↗
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
};
