import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://watchespro.vercel.app/", changeFrequency: "monthly", priority: 1 }];
}