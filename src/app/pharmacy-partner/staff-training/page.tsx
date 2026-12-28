import { VideoPage } from "@/components/video-page";
import { pageMeta } from "@/lib/site";
import { TRAINING_TRANSCRIPT } from "@/lib/video-transcripts";
import { DEMO_VIDEO, TRAINING_VIDEO } from "@/lib/videos";

export const metadata = pageMeta({
  title: ["Medical store staff training video: billing and stock", "Medical store staff training video"],
  description: "Train medical store and hospital pharmacy staff in 8 minutes: counter billing, returns, stock, purchases, udhaar khata and GST reports, step by step.",
  path: TRAINING_VIDEO.path,
});

const SHORTCUTS = [
  ["F3", "Search for a medicine"],
  ["Tab", "Move to the next cell"],
  ["F2", "Set a special price"],
  ["F4", "Go to the customer’s phone number"],
  ["Ctrl + Enter", "Charge the bill"],
];

export default function StaffTraining() {
  return (
    <VideoPage
      video={TRAINING_VIDEO}
      crumb="Staff training video"
      eyebrow="Staff training"
      h1="Medical store staff training:"
      accent="every screen in 8 minutes"
      intro="Show this to every new team member before their first shift. Pause at each chapter and try the step on your own MedMate Partner Console."
      transcript={TRAINING_TRANSCRIPT}
      notes={[
        "To undo a bill, always use Return. Your GST records then stay correct.",
        "Give every staff member their own login and four-digit PIN, and never share a PIN.",
        "Features vary by plan, and online orders begin when the MedMate app opens in Bengaluru.",
        "Reports in the console are working papers for your CA, not GST filings. The video shows a demo shop with sample data.",
      ]}
      next={{ video: DEMO_VIDEO, title: "New to MedMate?", text: "Start with the short walkthrough of the whole console, made for pharmacy, hospital and clinic owners." }}
      updated="2026-12-28"
    >
      <section aria-labelledby="keys-h" className="flex flex-col gap-5">
        <h2 id="keys-h" className="d-h3">Billing shortcuts to keep at the counter</h2>
        <dl className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {SHORTCUTS.map(([k, what]) => (
            <div key={k} className="flex min-h-12 items-center gap-3 rounded-xl bg-mint-50 px-4 py-2.5 text-[15px] ring-1 ring-mint-200">
              <dt className="shrink-0 font-mono text-[14px] font-semibold text-green-700">{k}</dt><dd>{what}</dd>
            </div>
          ))}
        </dl>
      </section>
    </VideoPage>
  );
}
