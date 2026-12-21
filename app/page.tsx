import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Process } from "@/components/process";
import { Services } from "@/components/services";
import { Testimonials } from "@/components/testimonials";
import { Why } from "@/components/why";
import { Work } from "@/components/work";
import { contacts } from "@/lib/content";
import { siteDescription, siteName, siteUrl } from "@/lib/site";

// Structured data helps search engines and AI tools understand who the site belongs to.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      description: siteDescription,
      inLanguage: ["uk", "en"],
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: siteName,
      url: siteUrl,
      jobTitle: "Фронтенд-розробник",
      description: siteDescription,
      knowsAbout: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Веброзробка"],
      knowsLanguage: ["uk", "en"],
      sameAs: [contacts.github, contacts.linkedin, contacts.telegram],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      name: `${siteName}: розробка сайтів і вебзастосунків`,
      url: siteUrl,
      provider: { "@id": `${siteUrl}/#person` },
      areaServed: ["UA", "Worldwide"],
      serviceType: [
        "Розробка лендінгів",
        "Розробка інтернет-магазинів",
        "Розробка вебзастосунків",
        "Оновлення та міграція сайтів на Next.js",
      ],
    },
  ],
};

const Page = () => (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
    />
    <Header />
    <main>
      <Hero />
      <Services />
      <Why />
      <Work />
      <Process />
      <Testimonials />
      <Faq />
    </main>
    <Contact />
    <Footer />
  </>
);

export default Page;
