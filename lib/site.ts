// Public site address. Set NEXT_PUBLIC_SITE_URL in .env.local and in the hosting settings,
// for example https://your-domain.com (no trailing slash).
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const siteName = "Віталій Притула";

export const siteDescription =
  "Фронтенд-розробник Віталій Притула: лендінги, інтернет-магазини та вебзастосунки на React і Next.js. Пояснюю простими словами, домовленості фіксую письмово, відповідаю протягом доби.";
