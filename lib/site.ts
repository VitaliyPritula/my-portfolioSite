// Public site address. NEXT_PUBLIC_SITE_URL overrides it (.env.local or hosting settings, no trailing slash).
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-vitaliy.vercel.app").replace(/\/$/, "");

export const siteName = "Віталій Притула";

export const siteDescription =
  "Фронтенд-розробник Віталій Притула створює лендінги, інтернет-магазини та вебзастосунки на React і Next.js під конкретну задачу бізнесу. Фіксуємо мету й обсяг письмово.";
