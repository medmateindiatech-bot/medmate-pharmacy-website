import Link from "next/link";
import { PincodeFinder } from "@/components/pincode-finder";
import { Breadcrumbs, Container, Faq, GetAppLink, Heading, Icon, JsonLd } from "@/components/ui";
import { AREAS, PINCODES, ZONES, areasForPin } from "@/lib/areas";
import { NEAR_ME_FAQS } from "@/lib/landing";
import { SITE_URL, pageMeta } from "@/lib/site";

// Landing page for "pharmacies near me", "chemist near me" and "drug stores close to me" (about 550K, 90K and 550K
// searches a month; Veritas keyword gap, 29 Nov 2026) and the tracked keyword "medical store near me open now".
export const metadata = {
  ...pageMeta({
    title: ["Pharmacy near me in Bengaluru: find chemists by pincode", "Pharmacy near me in Bengaluru, by pincode"],
    description:
      "Find licensed pharmacies and chemists near you in Bengaluru by pincode. MedMate, launching soon, compares their prices and delivers from the nearest one.",
    path: "/pharmacy-near-me",
  }),
  keywords: ["pharmacy near me", "chemist near me", "medical store near me", "pharmacies near me open now", "drug store near me", "chemist shop near me Bangalore"],
};

const CHECKS: [string, string, string][] = [
  ["shield", "A drug licence on display", "Every retail pharmacy in India needs a drug licence from the state drugs control department, and it should be displayed in the shop."],
  ["user", "A registered pharmacist", "Prescription medicines must be dispensed by or under a registered pharmacist. Ask for them if you are unsure about a medicine."],
  ["rx-doc", "A proper bill", "Ask for a bill showing the medicine, batch number, expiry date and price. You need it for returns, insurance and safety recalls."],
  ["store", "Never above MRP", "No pharmacy may charge more than the MRP printed on the pack. Many charge less, so prices can differ between nearby chemists."],
];

export default function PharmacyNearMe() {
  const pins = Object.keys(PINCODES).sort();
  const finder = Object.fromEntries(pins.map((p) => [p, { places: PINCODES[p], areas: areasForPin(p).map((a) => [a.name, a.slug] as [string, string]) }]));
  return (
    <main>
      <section className="brand-zone relative overflow-hidden text-white">
        <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative flex flex-col gap-5 py-8 sm:gap-6 sm:py-10 lg:py-14">
          <div className="[&_a]:text-mint-200 [&_a:hover]:text-white [&_span[aria-current]]:text-white"><Breadcrumbs base={SITE_URL} items={[["Home", "/"], ["Pharmacy near me", "/pharmacy-near-me"]]} /></div>
          <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-10">
            <div className="flex flex-col gap-5">
              <p className="d-eyebrow text-gold">Bengaluru · {pins.length} pincodes · launching soon</p>
              <h1 className="d-hero">Pharmacy <span className="text-gold">near me</span></h1>
              <p className="d-lead max-w-[620px] text-mint-200">Bengaluru has a chemist on almost every street. Type your pincode to see your area. When MedMate launches, it will show the licensed pharmacies near you that have your medicines, what each one charges and how fast they can deliver, so you never walk from shop to shop again.</p>
              <div className="flex flex-wrap gap-3">
                <GetAppLink from="pharmacy-near-me" variant="gold">Join the waitlist<Icon name="chev-r" size={18} /></GetAppLink>
                <Link href="/bengaluru" className="press d-btn inline-flex h-12 items-center justify-center rounded-xl px-5 text-white ring-[1.5px] ring-white/40 hover:bg-white/10 max-sm:w-full">All {AREAS.length} areas</Link>
              </div>
            </div>
            <PincodeFinder data={finder} />
          </div>
        </Container>
      </section>

      <Container className="flex flex-col gap-12 py-10 sm:py-16 lg:gap-20">
        <section aria-labelledby="checks" className="flex flex-col gap-6">
          <Heading eyebrow="Before you buy" title="How to tell a pharmacy is" accent="the real thing" />
          <ul id="checks" className="grid gap-4 md:grid-cols-2">
            {CHECKS.map(([ic, t, s]) => (
              <li key={t} className="flex gap-4 rounded-2xl border border-line p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-forest text-gold"><Icon name={ic} size={20} /></span>
                <div className="flex flex-col gap-1"><h3 className="text-[17px] font-bold leading-6">{t}</h3><p className="text-[15px] leading-6 text-ink-2">{s}</p></div>
              </li>
            ))}
          </ul>
          <p className="text-ink-2">More: <Link href="/blog/how-to-check-medicine-is-genuine" className="font-semibold text-green-700 underline underline-offset-2">how to check a medicine is genuine</Link> · <Link href="/compare-medicine-prices" className="font-semibold text-green-700 underline underline-offset-2">why prices differ between chemists</Link> · <Link href="/blog/late-night-medicine-bengaluru" className="font-semibold text-green-700 underline underline-offset-2">finding a pharmacy at night</Link></p>
        </section>

        {ZONES.map((z) => (
          <section key={z.slug} aria-labelledby={`${z.slug}-h`} className="flex flex-col gap-4">
            <h2 id={`${z.slug}-h`} className="d-h3">Pharmacies in {z.zone}</h2>
            <ul className="pill-list flex flex-wrap gap-2">
              {z.areas.map((a) => (
                <li key={a.slug}><Link href={`/bengaluru/${a.slug}`} className="inline-flex rounded-full border border-line px-4 py-2 font-medium text-ink-2 hover:border-green hover:text-green">{a.name}</Link></li>
              ))}
            </ul>
          </section>
        ))}

        <section className="grid gap-5 lg:grid-cols-[1fr_1.6fr] lg:gap-10">
          <Heading title="Common" accent="questions" />
          <Faq items={NEAR_ME_FAQS} />
        </section>

        <section className="tint-zone flex flex-col items-center gap-5 rounded-3xl px-5 py-10 text-center ring-1 ring-mint-200 sm:rounded-[40px] sm:px-6 sm:py-14">
          <h2 className="d-h2 max-w-[640px]">Your nearest pharmacy, <span className="text-green">one tap away</span></h2>
          <GetAppLink from="pharmacy-near-me-end">Join the waitlist<Icon name="chev-r" size={18} /></GetAppLink>
        </section>
      </Container>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Pharmacy near me in Bengaluru",
        url: `${SITE_URL}/pharmacy-near-me`,
        about: { "@type": "Thing", name: "Pharmacies in Bengaluru" },
        publisher: { "@id": `${SITE_URL}/#org` },
        isPartOf: { "@id": `${SITE_URL}/#website` },
      }} />
    </main>
  );
}
