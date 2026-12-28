import { VideoPage } from "@/components/video-page";
import { pageMeta } from "@/lib/site";
import { DEMO_TRANSCRIPT } from "@/lib/video-transcripts";
import { DEMO_VIDEO, TRAINING_VIDEO } from "@/lib/videos";

export const metadata = pageMeta({
  title: ["Pharmacy billing software demo video (3 minutes)", "Pharmacy software demo video"],
  description: "Watch a 3-minute demo of pharmacy billing software: GST bills, online orders, stock and expiry, purchases, udhaar khata and reports for your CA.",
  path: DEMO_VIDEO.path,
});

export default function DemoVideo() {
  return (
    <VideoPage
      video={DEMO_VIDEO}
      crumb="Demo video"
      eyebrow="Demo video"
      h1="Pharmacy billing software demo:"
      accent="the whole console in 3 minutes"
      intro="See how a medical shop runs on the MedMate Partner Console, from the first GST bill of the morning to the reports your CA asks for. Made for pharmacy, hospital and clinic owners."
      transcript={DEMO_TRANSCRIPT}
      notes={[
        "Features vary by plan. Plans and prices are on the pharmacy page.",
        "Online orders begin when the MedMate app opens in Bengaluru. Billing, stock and reports work today.",
        "Reports in the console are working papers for your CA, not GST filings.",
        "The video shows a demo shop with sample data.",
      ]}
      next={{ video: TRAINING_VIDEO, title: "Next: train your staff", text: "Billing, returns, stock, khata and the daybook, one step at a time, for every new team member." }}
      updated="2026-12-28"
    />
  );
}
