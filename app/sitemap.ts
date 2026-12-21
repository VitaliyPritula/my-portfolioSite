import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const sitemap = (): MetadataRoute.Sitemap => [
  {
    url: `${siteUrl}/`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
  },
  {
    url: `${siteUrl}/en`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  },
];

export default sitemap;
