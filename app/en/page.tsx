import type { Metadata } from "next";
import Page from "../page";
import { siteUrl } from "@/lib/site";

const title = "Vitalii Prytula · frontend developer | Websites, stores and web apps";
const description =
  "Frontend developer Vitalii Prytula builds landing pages, online stores and web apps with React and Next.js for a specific business goal. Scope and agreements in writing.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/en",
    languages: { "uk-UA": "/", "en-US": "/en" },
  },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/en`,
    images: ["/og-image.png"],
    locale: "en_US",
    alternateLocale: ["uk_UA"],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default Page;
