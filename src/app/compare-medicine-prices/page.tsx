import Link from "next/link";
import { FeatureLanding } from "@/components/feature";
import { Heading, Icon } from "@/components/ui";
import { CATEGORIES } from "@/lib/catalogue";
import { pageMeta } from "@/lib/site";

// Search and AI landing page for "medicine price comparison" / "compare medicine prices online" and the tracked
// AI prompt "how to compare medicine prices across pharmacies in Bengaluru" (Veritas, 29 Nov 2026).
export const metadata = {
  ...pageMeta({
    title: ["Compare medicine prices across pharmacies", "Compare medicine prices in Bengaluru"],
    description:
      "Compare what pharmacies near you charge for the same medicine. MRP is a ceiling, not the price: chemists in Bengaluru can sell below it. MedMate is launching soon.",
    path: "/compare-medicine-prices",
  }),
  keywords: ["compare medicine prices", "medicine price comparison", "compare medicine prices online", "medicine price comparison India", "cheapest pharmacy near me", "medicine below MRP Bengaluru"],
};

const RULES: [string, string, string][] = [
  ["shield", "MRP is the most anyone can charge", "The maximum retail price printed on the pack includes all taxes. No pharmacy may charge more than MRP, but any pharmacy may charge less."],
  ["store", "Prices differ between chemists", "Each pharmacy decides its own discount, so the same strip can cost different amounts a few streets apart. Comparing before you buy is how you find the lower price."],
  ["rx-doc", "Same salt, different brands", "Many medicines are sold by several makers with the same active ingredient and strength. A pharmacist can offer a same-salt alternative only with your consent; ask your doctor if you are unsure."],
  ["info", "Some prices are capped by law", "For medicines on the National List of Essential Medicines, the National Pharmaceutical Pricing Authority (NPPA) sets a ceiling price that every maker must follow."],
];

const READS: [string, string][] = [
  ["Why pharmacies can sell medicines below MRP", "/blog/why-pharmacies-sell-below-mrp"],
  ["Generic vs branded medicines: what “same salt” means", "/blog/generic-vs-branded-medicines-same-salt"],
  ["How to check if a medicine is genuine", "/blog/how-to-check-medicine-is-genuine"],
  ["Medicine home delivery in Bengaluru", "/medicine-home-delivery"],
];

export default function CompareMedicinePrices() {
  return (
    <FeatureLanding
      path="/compare-medicine-prices"
      crumb="Compare medicine prices"
      eyebrow="Bengaluru · launching soon"
      title="Compare medicine prices"
      accent="before you pay."
      lead="The price on the pack is the maximum, not the price. Pharmacies in Bengaluru are free to sell below MRP, and many do. When MedMate launches, you will see what each licensed pharmacy near you charges for your whole order, with delivery time and charge, and choose the one that suits you."
      cta="Join the waitlist"
      to="/home"
      screen={["/screens/options.webp", "Preview of the pharmacy price comparison screen in the MedMate app in development"]}
      steps={[
        ["search", "Add your medicines", "Search by brand or salt, or upload a prescription, and add everything you need to one order."],
        ["store", "See every nearby price", "MedMate shows the total each nearby licensed pharmacy charges for your order, with any discount below MRP."],
        ["scooter", "Pick and get it delivered", "Choose on price, delivery time or the pharmacy you trust. A rider brings it to your door with a proper bill."],
      ]}
      points={[
        ["shield", "Never above MRP", "Every price shown is at or below the MRP printed on the pack, including all taxes."],
        ["user", "Your choice of pharmacy", "You decide which pharmacy fills the order. We do not hide the other prices."],
        ["rx-doc", "Pharmacist-checked", "Prescription medicines are dispensed only against a valid prescription, checked by a registered pharmacist."],
      ]}
      extra={
        <>
          <section aria-labelledby="rules" className="flex flex-col gap-6">
            <Heading eyebrow="Good to know" title="How medicine prices work" accent="in India" />
            <ul id="rules" className="grid gap-4 md:grid-cols-2">
              {RULES.map(([ic, t, s]) => (
                <li key={t} className="flex gap-4 rounded-2xl border border-line p-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-forest text-gold"><Icon name={ic} size={20} /></span>
                  <div className="flex flex-col gap-1"><h3 className="text-[17px] font-bold leading-6">{t}</h3><p className="text-[15px] leading-6 text-ink-2">{s}</p></div>
                </li>
              ))}
            </ul>
            <p className="d-caption text-muted">Source: <a href="https://nppa.gov.in/en" rel="noopener" className="text-green-700 underline underline-offset-2">National Pharmaceutical Pricing Authority (NPPA)</a>, Government of India.</p>
          </section>
          <section aria-labelledby="cats" className="flex flex-col gap-4">
            <h2 id="cats" className="d-h3">Check MRPs by category</h2>
            <div className="pill-list flex flex-wrap gap-2">
              {CATEGORIES.map((c) => <Link key={c.id} href={`/medicines/${c.slug}`} className="rounded-full border border-line px-4 py-2 font-medium text-ink-2 hover:border-green hover:text-green">{c.name}</Link>)}
              <Link href="/medicines" className="rounded-full bg-mint-100 px-4 py-2 font-semibold text-green-700">All medicines A to Z</Link>
            </div>
          </section>
          <section aria-labelledby="reads" className="flex flex-col gap-4">
            <h2 id="reads" className="d-h3">Helpful guides</h2>
            <ul className="grid gap-3 md:grid-cols-2">
              {READS.map(([t, href]) => (
                <li key={href}><Link href={href} className="lift flex items-center justify-between gap-3 rounded-2xl border border-line p-5 font-semibold hover:text-green-700">{t}<Icon name="chev-r" size={18} /></Link></li>
              ))}
            </ul>
          </section>
        </>
      }
      faqs={[
        ["How can I compare medicine prices across pharmacies in Bengaluru?", "Ask each chemist for their price on the same pack, or, when MedMate launches, add your medicines once and see every nearby licensed pharmacy’s total, with delivery time and charge, side by side before you pay."],
        ["Can a pharmacy charge more than MRP?", "No. MRP is the maximum retail price including all taxes. Charging more is not allowed; any pharmacy may charge less."],
        ["Why does the same medicine cost different amounts at different chemists?", "Pharmacies set their own discounts below MRP, depending on what they paid their distributor and how much they sell."],
        ["Are cheaper same-salt medicines as good?", "Medicines with the same active ingredient, strength and form are meant to work the same way. A pharmacist can offer one only with your consent; ask your doctor if you are unsure."],
        ["Does MedMate charge extra on top of the pharmacy’s price?", "The app shows the pharmacy’s price and any delivery charge for your order before you pay, so you see the full amount up front."],
      ]}
    />
  );
}
