import type { MetadataRoute } from "next";
import { RESORT_INFO, ROOM_CATEGORIES } from "@/data/resort";

const LAST_MODIFIED = new Date("2026-11-26");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = RESORT_INFO.baseUrl;

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: base,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${base}/about`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${base}/nearby-places`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/contact`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const roomRoutes: MetadataRoute.Sitemap = ROOM_CATEGORIES.map((room) => ({
    url: `${base}/rooms/${room.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [...coreRoutes, ...roomRoutes];
}
