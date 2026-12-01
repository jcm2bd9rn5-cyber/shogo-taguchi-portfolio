import type { MetadataRoute } from "next";
import { newsEntries } from "@/lib/news";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://shogo-one.vercel.app").replace(/\/$/, "");
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/news`, changeFrequency: "monthly", priority: 0.8 },
    ...newsEntries.map((entry): MetadataRoute.Sitemap[number] => ({ url: `${base}/news/${entry.slug}`, lastModified: entry.date, changeFrequency: "yearly", priority: 0.7 })),
  ];
}
