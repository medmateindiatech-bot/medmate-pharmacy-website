// Videos on /pharmacy-partner, each with its own watch page (/pharmacy-partner/demo-video and /staff-training) (Dec 2026).
// To publish a video, paste its YouTube id (the part after "watch?v=" or "youtu.be/") into youtubeId and set uploadDate
// (the date, or date and time, it went up on YouTube). An empty youtubeId shows a placeholder card instead of a player.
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

/** A console video with its running time and the chapters listed next to the player (times match the chapters on YouTube). */
export type ConsoleVideo = Video & { length: string; duration: string; chapters: [string, string][]; /** The page where this video is the main content. */ path: string };

export const DEMO_VIDEO: ConsoleVideo = {
  youtubeId: "5aGVlBxpmK8",
  uploadDate: "2026-12-27T17:58:25+00:00",
  title: "Get your medical shop online: GST billing, stock, udhaar and orders on one screen",
  description: "A 3-minute walkthrough of the MedMate Partner Console for pharmacy, hospital and clinic owners: GST billing at the counter, orders from the MedMate app, batch-wise stock with expiry alerts, distributor purchases, rack locations, customer credit (udhaar khata), offers and reports for your CA.",
  poster: "/partner/console-demo.webp",
  path: "/pharmacy-partner/demo-video",
  length: "3 minutes",
  duration: "PT2M49S",
  chapters: [
    ["0:08", "Dashboard: sales, profit, cash and UPI"],
    ["0:30", "GST billing in seconds"],
    ["1:01", "Online orders from the MedMate app"],
    ["1:13", "Stock, batches and expiry alerts"],
    ["1:30", "Purchases and distributors"],
    ["1:49", "Rack and locations"],
    ["1:58", "Customers and udhaar khata"],
    ["2:08", "Offers and coupons"],
    ["2:21", "Reports and GST for your CA"],
  ],
};

export const TRAINING_VIDEO: ConsoleVideo = {
  youtubeId: "LyBy2rtwyJg",
  uploadDate: "2026-12-27T17:42:48+00:00",
  title: "Medical store and hospital pharmacy training: billing, stock, returns and GST",
  description: "Medical store and hospital pharmacy training for your staff on the MedMate Partner Console: billing, returns, stock, udhaar khata and GST reports, step by step in 8 minutes.",
  path: "/pharmacy-partner/staff-training",
  length: "8 minutes",
  duration: "PT8M1S",
  chapters: [
    ["0:16", "Getting around and the dashboard"],
    ["1:06", "Counter billing, field by field"],
    ["2:24", "Sales, reprints and returns"],
    ["3:24", "Customers and udhaar khata"],
    ["4:03", "Hospital billing"],
    ["4:24", "Inventory, expiry and stock adjustments"],
    ["5:06", "Purchases and distributors"],
    ["6:43", "Reports, GST and the daybook"],
    ["7:10", "Staff, logins and invoice settings"],
    ["7:42", "A normal day at the counter"],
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
/** Seconds from a "m:ss" chapter time. */
export const ytSeconds = (t: string) => t.split(":").reduce((a, b) => a * 60 + Number(b), 0);
export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const ytPoster = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
