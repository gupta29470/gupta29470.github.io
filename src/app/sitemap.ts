import type { MetadataRoute } from "next";

import { work } from "@/content/work";

/**
 * The home page and one page per system. The two resume files are downloads,
 * not pages, and are deliberately not listed.
 *
 * `lastModified` is the build time. That is honest for a static export: the
 * deployed artifact really was produced then, and there is no content database
 * to ask for a truer answer.
 */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://gupta29470.github.io";
  const lastModified = new Date();

  return [
    {
      url: `${base}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...work.map((item) => ({
      url: `${base}/systems/${item.slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
