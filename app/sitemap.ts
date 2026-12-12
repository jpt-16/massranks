import type { MetadataRoute } from "next";
import { getPlayers, getRankings, getSite } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSite().url;
  return [
    { url: base, changeFrequency: "daily", priority: 1 },
    { url: `${base}/players`, changeFrequency: "daily", priority: 0.7 },
    ...getRankings().map((r) => ({
      url: `${base}/rankings/${r.id}`,
      lastModified: r.updated,
      changeFrequency: "daily" as const,
      priority: 0.9,
    })),
    ...getPlayers().map((p) => ({
      url: `${base}/players/${p.id}`,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
  ];
}
