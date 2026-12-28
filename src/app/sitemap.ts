import { PARTNER_PAGES } from "@/lib/partner-pages";
import type { MetadataRoute } from "next";
import { CATEGORIES, GENERICS, PRODUCTS, details, genericHref, isThin, productHref } from "@/lib/catalogue";
import { POSTS } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import { DEMO_VIDEO, TRAINING_VIDEO, ytPoster, ytSeconds } from "@/lib/videos";

export const dynamic = "force-static";

/** When the site's page text last changed (SEO batches 29 Nov 2026; sources and dates 22 Dec 2026). */
const CONTENT_UPDATED = "2026-12-23";

export default function sitemap(): MetadataRoute.Sitemap {
  // Real "last changed" dates, not the build time: a date that moves on every deploy tells search engines nothing.
  // Bump CONTENT_UPDATED (and the medicine pages' PAGE_UPDATED) when page text actually changes.
  const now = new Date(CONTENT_UPDATED);
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" = "weekly") => ({ url: SITE_URL + path, lastModified: now, changeFrequency, priority });
  return [
    page("", 1, "daily"),
    page("/download", 0.9),
    page("/premium", 0.8, "monthly"),
    page("/medicines", 0.9, "daily"),
    page("/upload-prescription", 0.8, "monthly"),
    page("/medicine-home-delivery", 0.9, "monthly"),
    page("/compare-medicine-prices", 0.9, "monthly"),
    page("/medicine-delivery-app", 0.9, "monthly"),
    page("/pharmacy-near-me", 0.9, "monthly"),
    // Demo and staff training videos added 28 Dec 2026.
    { ...page("/pharmacy-partner", 0.9), lastModified: new Date("2026-12-28") },
    // One page per console video, with the video details Google reads from a sitemap.
    ...[DEMO_VIDEO, TRAINING_VIDEO].map((v) => ({
      ...page(v.path, 0.8, "monthly"), lastModified: new Date("2026-12-28"),
      videos: [{ title: v.title, thumbnail_loc: ytPoster(v.youtubeId), description: v.description, player_loc: `https://www.youtube.com/embed/${v.youtubeId}`, duration: ytSeconds(v.duration.replace(/^PT(\d+)M(\d+)S$/, "$1:$2")), publication_date: v.uploadDate }],
    })),
    ...PARTNER_PAGES.map((p) => page(`/pharmacy-partner/${p.slug}`, 0.8, "monthly")),
    { ...page("/clinic-software", 0.8, "monthly"), lastModified: new Date("2026-12-28") },
    page("/blog", 0.8, "weekly"),
    page("/bengaluru", 0.9, "weekly"),
    page("/about", 0.6, "monthly"),
    page("/contact", 0.5, "monthly"),
    page("/editorial-policy", 0.4, "monthly"),
    page("/privacy", 0.3, "monthly"),
    page("/terms", 0.3, "monthly"),
    ...CATEGORIES.map((c) => page(`/medicines/${c.slug}`, 0.8)),
    // Generic-name pages, written 13 Dec 2026.
    { url: SITE_URL + "/generic", lastModified: new Date("2026-12-13"), changeFrequency: "weekly" as const, priority: 0.8 },
    ...GENERICS.map((g) => ({ url: SITE_URL + genericHref(g), lastModified: new Date("2026-12-13"), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...POSTS.map((g) => ({ url: `${SITE_URL}/blog/${g.slug}`, lastModified: new Date(g.updated ?? g.date), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...PRODUCTS.filter((p) => !isThin(p)).map((p) => ({
      url: SITE_URL + productHref(p),
      lastModified: details(p.id)?.updated ? new Date(details(p.id)!.updated!) : now,
      changeFrequency: "weekly" as const,
      priority: details(p.id)?.updated ? 0.8 : details(p.id) ? 0.7 : 0.5,
      ...(p.img ? { images: [SITE_URL + p.img] } : {}),
    })),
  ];
}
