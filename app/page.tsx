import { About } from "@/src/components/about";
import { Ai } from "@/src/components/ai";
import { Contact } from "@/src/components/contact";
import { Faq } from "@/src/components/faq";
import { Footer } from "@/src/components/footer";
import { Header } from "@/src/components/header";
import { Hero } from "@/src/components/hero";
import { MobileCta } from "@/src/components/mobile-cta";
import { NotFor } from "@/src/components/not-for";
import { Process } from "@/src/components/process";
import { Services } from "@/src/components/services";
import { Testimonials } from "@/src/components/testimonials";
import { Why } from "@/src/components/why";
import { Work } from "@/src/components/work";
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
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Послуги",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Лендінг, сайт-візитка",
            priceCurrency: "UAH",
            priceSpecification: { "@type": "PriceSpecification", minPrice: 8000, priceCurrency: "UAH" },
          },
          {
            "@type": "Offer",
            name: "Інтернет-магазин",
            priceCurrency: "UAH",
            priceSpecification: { "@type": "PriceSpecification", minPrice: 35000, priceCurrency: "UAH" },
          },
          {
            "@type": "Offer",
            name: "Вебзастосунок, дашборд",
            priceCurrency: "UAH",
            priceSpecification: { "@type": "PriceSpecification", minPrice: 40000, priceCurrency: "UAH" },
          },
        ],
      },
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
      <Work />
      <Services />
      <NotFor />
      <Why />
      <Ai />
      <About />
      <Process />
      <Testimonials />
      <Faq />
    </main>
    <Contact />
    <Footer />
    <MobileCta />
  </>
);

export default Page;
