import type { MetadataRoute } from "next";

import { work } from "@/content/work";

/**
 * The home page and one page per system. The two resume files are downloads,
 * not pages, and are deliberately not listed.
 *
 * Kept to the minimum Google needs: url + date-only lastmod. Optional
 * priority/changefreq fields add no value, and a build-time millisecond
 * timestamp has caused Search Console "could not read" noise for fresh sites.
 */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://gupta29470.github.io";
  const lastModified = new Date().toISOString().slice(0, 10);

  return [
    {
      url: `${base}/`,
      lastModified,
    },
    ...work.map((item) => ({
      url: `${base}/systems/${item.slug}/`,
      lastModified,
    })),
  ];
}
