// Videos on /pharmacy-partner (Dec 2026).
// To publish a video, paste its YouTube id (the part after "watch?v=" or "youtu.be/") into youtubeId and set uploadDate
// (YYYY-MM-DD, the day it went up on YouTube). An empty youtubeId shows a placeholder card instead of a player.
// Owner stories must be real pharmacy owners who agreed to be named; never fill these with invented people or quotes.

export type Video = {
  youtubeId: string;
  uploadDate: string;
  title: string;
  description: string;
  /** Poster shown before the video is published (and as the structured-data thumbnail). */
  poster?: string;
  vertical?: boolean;
};

export const DEMO_VIDEO: Video & { length: string; chapters: [string, string][] } = {
  youtubeId: "",
  uploadDate: "",
  title: "MedMate Partner console: full walkthrough of every module",
  description: "A step-by-step walkthrough of the MedMate Partner console: counter billing with first-expiry batches, GST invoices, sales and returns, online orders, customer credit, distributors and purchases, inventory with batch and expiry tracking, rack locations, offers, expenses, GST reports, staff and permissions.",
  poster: "/partner/console-demo.webp",
  length: "About 6 minutes",
  chapters: [
    ["0:41", "Dashboard"],
    ["1:13", "Billing at the counter"],
    ["2:03", "Sales and returns"],
    ["2:23", "Online orders"],
    ["2:33", "Customers and credit (khata)"],
    ["3:03", "Distributors"],
    ["3:15", "Purchases and purchase returns"],
    ["3:42", "Inventory, batches and expiry"],
    ["4:07", "Rack and locations"],
    ["4:47", "Reports and GST"],
    ["5:04", "Staff, users and permissions"],
  ],
};

export type OwnerStory = Video & {
  /** Owner's name, as they agreed to be shown. Empty until a real story is recorded. */
  name: string;
  shop: string;
  area: string;
  /** One sentence from the video, in the owner's own words. */
  quote: string;
};

/** Three slots. Fill one only with a real, recorded owner who has agreed to appear. */
export const OWNER_STORIES: OwnerStory[] = [
  { youtubeId: "", uploadDate: "", title: "", description: "", name: "", shop: "", area: "", quote: "" },
  { youtubeId: "", uploadDate: "", title: "", description: "", name: "", shop: "", area: "", quote: "" },
  { youtubeId: "", uploadDate: "", title: "", description: "", name: "", shop: "", area: "", quote: "" },
];


export const ytEmbed = (id: string, start?: string) => {
  const s = start ? start.split(":").reduce((a, b) => a * 60 + Number(b), 0) : 0;
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0${s ? `&start=${s}` : ""}`;
};
export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
