import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: "*", allow: "/", disallow: "/api/" },
  sitemap: `${siteUrl}/sitemap.xml`,
  host: siteUrl,
});

export default robots;
