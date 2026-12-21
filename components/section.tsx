import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  lead?: string;
  tone?: "plain" | "tinted";
  children: ReactNode;
};

export const Section = ({ id, title, lead, tone = "plain", children }: SectionProps) => (
  <section id={id} className={tone === "tinted" ? "border-y border-line bg-surface" : ""}>
    <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
      <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
      {lead ? <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{lead}</p> : null}
      <div className="mt-12">{children}</div>
    </div>
  </section>
);
