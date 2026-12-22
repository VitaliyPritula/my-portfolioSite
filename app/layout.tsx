import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { LanguageProvider } from "@/src/components/language-provider";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const title = `Сайти, магазини й вебзастосунки для конкретних задач бізнесу · ${siteName} · фронтенд-розробник`;
const sitePreviewImage = {
  url: "/og-image.png",
  width: 1602,
  height: 738,
  alt: "Превʼю сайту портфоліо Віталія Притули",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  keywords: [
    "фронтенд-розробник",
    "Next.js розробник",
    "React розробник",
    "створення сайтів",
    "розробка лендінгів",
    "інтернет-магазин на Next.js",
    "вебзастосунок",
    "frontend developer Ukraine",
  ],
  alternates: {
    canonical: "/",
    languages: { "uk-UA": "/", "en-US": "/en" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName,
    title,
    description: siteDescription,
    images: [sitePreviewImage],
    locale: "uk_UA",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteDescription,
    images: [sitePreviewImage.url],
  },
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="uk">
    <body>
      <LanguageProvider>{children}</LanguageProvider>
      <Analytics />
    </body>
  </html>
);

export default RootLayout;
