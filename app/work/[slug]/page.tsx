import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy, caseParams, findCase } from "@/src/components/case-study";
import { siteUrl } from "@/lib/site";

type Params = Promise<{ slug: string }>;

export const generateStaticParams = () => caseParams();

export const generateMetadata = async ({ params }: { params: Params }): Promise<Metadata> => {
  const { slug } = await params;
  const project = findCase("uk", slug);
  if (!project) return {};
  return {
    title: `${project.name} · ${project.kind}`,
    description: project.result,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { title: project.name, description: project.result, url: `${siteUrl}/work/${slug}`, images: ["/og-image.png"] },
  };
};

const CasePage = async ({ params }: { params: Params }) => {
  const { slug } = await params;
  if (!findCase("uk", slug)) notFound();
  return <CaseStudy lang="uk" slug={slug} />;
};

export default CasePage;
