// One place for the website's links and company facts.
import type { Metadata } from "next";

/** Where this website lives. Netlify sets URL during its builds; set SITE_URL when a custom domain is added. */
export const SITE_URL = (process.env.SITE_URL || process.env.URL || "http://localhost:3100").replace(/\/$/, "");

/** The customer app (installable web app today). */
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://medmate-india.netlify.app").replace(/\/$/, "");

/** Store listings. Empty until the apps are published; the site then shows "Coming soon" and opens the web app instead. */
export const PLAY_URL = process.env.NEXT_PUBLIC_PLAY_URL || "";
export const IOS_URL = process.env.NEXT_PUBLIC_IOS_URL || "";

/**
 * false until customers can actually order. While false, the site says "launching soon", every app button opens the
 * waitlist, and /download never forwards phones to the demo app (compliance review C2, C3).
 */
export const LAUNCHED = false;
export const LAUNCH_LINE = "Launching soon in Bengaluru";

export const COMPANY = "Medmate India Technology Private Limited";
export const REGISTERED_OFFICE = "2nd Floor, Plot No 190/108/2, Haralur Main Road, opposite Narayana Olympiad School, HSR Extension, Lakedew Residency, Bengaluru, Karnataka 560102";
/** Fill these in to show them in the footer and on /contact (E-Commerce Rules 2020, IT Rules 2021). Empty values are not shown. */
export const CIN = "U86909KA2026PTC224040";
export const GSTIN = "29AAVCM1995Q1Z2";
export const SUPPORT = { email: "ronipaul@medmatepharmacy.com", phone: "+91 80504 52929" };
export const GRIEVANCE_OFFICER = { name: "", designation: "", email: "", phone: "" };
/** Google Analytics 4 measurement ID (property "medmatepharmacy.com", owned by medmateindiatech@gmail.com). Empty turns analytics off. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-R8QPCC8VLM";
/** MedMate's social media pages, shown with their logos in the footer. */
export const SOCIALS = [
  { name: "LinkedIn", url: "https://www.linkedin.com/company/medmateonlinepharmacy" },
  { name: "Instagram", url: "https://www.instagram.com/medmateonlinepharmacy" },
  { name: "Facebook", url: "https://www.facebook.com/medmateonlinepharmacy" },
  { name: "Threads", url: "https://www.threads.com/@medmateonlinepharmacy" },
  { name: "YouTube", url: "https://www.youtube.com/@medmateonlinepharmacy" },
] as const;
/**
 * MedMate's own public profiles (Organization sameAs), so search engines tie this site to them and not to other Medmates.
 * The Maps link is the verified Google Business Profile (cid of place 0x79c6ab0edbe828b8). Add Crunchbase once it is live.
 */
export const SOCIAL_PROFILES: string[] = [...SOCIALS.map((s) => s.url), "https://maps.google.com/?cid=8774889004285307064"];
export const CITY = "Bengaluru";
export const TAGLINE = "Care · delivered in minutes";

// "Bangalore" is how most people type the city in search (Veritas volumes, 23 Dec 2026); the page text says both.
export const DEFAULT_TITLE = "Online medicine delivery in Bangalore | MedMate Pharmacy";
export const DEFAULT_DESCRIPTION =
  "MedMate Pharmacy, launching soon in Bangalore (Bengaluru): order medicines online from licensed pharmacies near you, with prices compared and Rx upload.";

/**
 * Every "get the app" action goes through /download, so one page decides where people land
 * (store on Android/iPhone once listed, the web app until then) and visits can be counted by `from`.
 * `to` is the app screen to open, e.g. /product/ab73.
 * Both go after "#" so search engines and site crawlers see one /download page, not one per button
 * (the "?from=" version created about 150 duplicate pages in the Veritas audit, 29 Nov 2026).
 */
export function downloadHref(from: string, to = "/home") {
  const q = new URLSearchParams({ from });
  if (to && to !== "/home") q.set("to", to);
  return `/download#${q}`;
}
export const downloadUrl = (from: string, to?: string) => SITE_URL + downloadHref(from, to);

/** Message for sending the app link to your own phone (WhatsApp, email). */
export const shareText = (url: string) => `Order medicines from pharmacies near you with MedMate: ${url}`;
export const whatsappHref = (url: string) => `https://wa.me/?text=${encodeURIComponent(shareText(url))}`;
export const mailHref = (url: string) =>
  `mailto:?subject=${encodeURIComponent("MedMate app link")}&body=${encodeURIComponent(shareText(url))}`;

/** Website policies hosted on this site. The app's own policies are linked from the app once it launches. */
export const LEGAL_LINKS = [
  ["Privacy notice", "/privacy"],
  ["Terms of use", "/terms"],
  ["Editorial policy", "/editorial-policy"],
  ["Contact and grievances", "/contact"],
] as const;

/** Serialises JSON-LD safely for a <script> tag. */
export const ld = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

/** Page metadata with its own canonical URL and social cards (every page must set its canonical). */
/** Social share image (public/og.png, built by scripts/make-images.py). */
export const OG_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: "MedMate: medicines from pharmacies near you, launching soon in Bengaluru" };
/** Homepage share + search thumbnail: real catalogue products (medicines and first aid), founder ask 2026-12-13. */
export const HOME_IMAGE = { url: "/home/medicines-first-aid-og.jpg", width: 1200, height: 630, alt: "Medicines and first-aid products available on MedMate" };
/** Same picture in the three ratios Google asks for in structured data. */
export const HOME_IMAGES = ["/home/medicines-first-aid-16x9.jpg", "/home/medicines-first-aid-4x3.jpg", "/home/medicines-first-aid-1x1.jpg"];

/** Google shows about 60 characters of a title and 155 of a description; longer ones get cut off mid-word. */
export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 155;
const BRAND_SUFFIX = " | MedMate"; // added by the title template in layout.tsx
/** Preferred suffix: the full brand name, which only this site uses ("MedMate" alone is shared with other companies). */
const LONG_BRAND_SUFFIX = " | MedMate Pharmacy";

/** Cuts text at a word boundary so it fits `max` characters. */
function cutWords(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max + 1).replace(/\s+\S*$/, "");
  return cut.replace(/[\s,:;–—-]+$/, "");
}

/**
 * Picks the first title that fits with " | MedMate" after it; if none does, the first that fits on its own
 * (without the brand); else the last option cut at a word. Write options longest and best first.
 */
export function fitTitle(options: string | string[]): { full: string; meta: Metadata["title"] } {
  const list = (Array.isArray(options) ? options : [options]).map((t) => t.replace(/\s+/g, " ").trim()).filter(Boolean);
  const withBrand = list.find((t) => t.length + BRAND_SUFFIX.length <= TITLE_MAX);
  // Same wording, longer brand when it still fits: never trade a better title for the longer suffix.
  if (withBrand && withBrand.length + LONG_BRAND_SUFFIX.length <= TITLE_MAX) return { full: withBrand + LONG_BRAND_SUFFIX, meta: { absolute: withBrand + LONG_BRAND_SUFFIX } };
  if (withBrand) return { full: withBrand + BRAND_SUFFIX, meta: withBrand };
  const alone = list.find((t) => t.length <= TITLE_MAX) ?? cutWords(list[list.length - 1], TITLE_MAX);
  return { full: alone, meta: { absolute: alone } };
}

/** Keeps whole sentences while they fit in 155 characters; otherwise cuts at a word and adds an ellipsis. */
export function fitDescription(text: string, max = DESCRIPTION_MAX) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  let out = "";
  for (const s of t.match(/[^.!?]+[.!?]+(\s|$)/g) ?? []) {
    if ((out + s).trim().length > max) break;
    out += s;
  }
  out = out.trim();
  return out.length >= 90 ? out : cutWords(t, max - 1) + "…";
}

/** Page metadata with its own canonical URL and social cards; titles and descriptions are fitted to Google's limits. */
export function pageMeta({ title, description, path, type = "website" }: { title: string | string[]; description: string; path: string; type?: "website" | "article" }): Metadata {
  const t = fitTitle(title);
  const d = fitDescription(description);
  return {
    title: t.meta,
    description: d,
    alternates: { canonical: path },
    openGraph: { type, siteName: "MedMate Pharmacy", locale: "en_IN", title: t.full, description: d, url: path, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: t.full, description: d, images: [OG_IMAGE.url] },
  };
}
