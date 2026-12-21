import Link from "next/link";
import { FeatureLanding } from "@/components/feature";
import { Heading, Icon } from "@/components/ui";
import { AREAS, POPULAR_AREAS } from "@/lib/areas";
import { HOME_DELIVERY_FAQS } from "@/lib/landing";
import { pageMeta } from "@/lib/site";
import { SRC } from "@/lib/sources";

// Search landing page for "medicine home delivery" (about 12,000 searches a month in India, Veritas, 29 Nov 2026)
// and "medicine delivery Bangalore". It answers the question first, then links to every area page and the guides.
export const metadata = {
  ...pageMeta({
    title: ["Medicine home delivery from local chemists", "Medicine home delivery in Bengaluru"],
    description:
      "Medicine home delivery in Bengaluru from licensed pharmacies near you: compare prices, upload a prescription and track the rider. MedMate is launching soon.",
    path: "/medicine-home-delivery",
  }),
  keywords: ["medicine home delivery", "medicine home delivery Bangalore", "medicine delivery Bengaluru", "home delivery of medicines near me", "pharmacy home delivery", "online medicine delivery"],
};

const AREA_LINKS = POPULAR_AREAS;

const READS: [string, string][] = [
  ["How to order prescription medicines online in Bengaluru", "/blog/order-medicines-online-with-prescription"],
  ["Need medicine late at night in Bengaluru?", "/blog/late-night-medicine-bengaluru"],
  ["The MedMate medicine delivery app", "/medicine-delivery-app"],
  ["Why pharmacies can sell medicines below MRP", "/blog/why-pharmacies-sell-below-mrp"],
  ["How to check if a medicine is genuine", "/blog/how-to-check-medicine-is-genuine"],
];

export default function MedicineHomeDelivery() {
  return (
    <FeatureLanding
      sources={[SRC.dca, SRC.nppa]}
      path="/medicine-home-delivery"
      crumb="Medicine home delivery"
      eyebrow="Bengaluru · launching soon"
      title="Medicine home delivery"
      accent="from pharmacies near you."
      lead="MedMate is launching medicine home delivery across Bengaluru. Your order comes from a licensed neighbourhood pharmacy a short ride away, so you see each pharmacy’s price before you pay, prescription medicines are checked by a pharmacist, and you can track the rider to your door."
      cta="Join the waitlist"
      to="/home"
      screen={["/screens/pharmacies.webp", "Preview of licensed pharmacies near you, with delivery times, in the MedMate app in development"]}
      steps={[
        ["search", "Search or upload", "Search for a medicine by brand or salt, or upload a photo of your prescription."],
        ["store", "Compare nearby pharmacies", "See what licensed pharmacies near you charge for your order, and the delivery time and charge, before you pay."],
        ["rx-doc", "Pharmacist check", "For prescription medicines, a registered pharmacist checks your prescription before anything is packed."],
        ["scooter", "Delivered and tracked", "A rider brings the order to your door, with live tracking, a bill from the pharmacy and an OTP at handover."],
      ]}
      points={[
        ["shield", "Licensed pharmacies only", "Every order is filled by a licensed retail pharmacy, with a proper bill, never by an unlicensed warehouse."],
        ["refill", "Regular medicines, on time", "Save prescriptions and set refill reminders so a monthly medicine does not run out."],
        ["pin", "Across Bengaluru", `MedMate is planned for ${AREAS.length} areas of Bengaluru, from Koramangala and HSR Layout to Whitefield and Hebbal.`],
      ]}
      extra={
        <>
          <section aria-labelledby="areas" className="flex flex-col gap-6">
            <Heading eyebrow="Where" title="Medicine delivery in" accent="your area" />
            <ul id="areas" className="flex flex-wrap gap-2">
              {AREA_LINKS.map((a) => (
                <li key={a.slug}>
                  <Link href={`/bengaluru/${a.slug}`} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-mint-50 px-4 py-2 text-[15px] font-semibold text-forest ring-1 ring-mint-200 hover:ring-green">
                    <Icon name="pin" size={15} className="text-green-700" />{a.name}
                  </Link>
                </li>
              ))}
              <li><Link href="/bengaluru" className="inline-flex min-h-11 items-center px-2 font-semibold text-green-700 hover:underline">All {AREAS.length} areas and pincodes</Link></li>
            </ul>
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
      faqs={HOME_DELIVERY_FAQS}
    />
  );
}
