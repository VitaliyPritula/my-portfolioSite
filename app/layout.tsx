import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LanguageProvider } from "@/components/language-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Віталій Притула · фронтенд-розробник | Сайти та вебзастосунки",
  description:
    "Лендінги, інтернет-магазини та вебзастосунки на React і Next.js для бізнесу. Frontend developer: landing pages, online stores and web apps.",
  openGraph: {
    title: "Віталій Притула · фронтенд-розробник",
    description: "Сайти та вебзастосунки, які працюють на ваш бізнес.",
    type: "website",
  },
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="uk">
    <body>
      <LanguageProvider>{children}</LanguageProvider>
    </body>
  </html>
);

export default RootLayout;
