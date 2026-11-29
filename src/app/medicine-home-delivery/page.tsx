import Link from "next/link";
import { FeatureLanding } from "@/components/feature";
import { Heading, Icon } from "@/components/ui";
import { AREAS, POPULAR_AREAS } from "@/lib/areas";
import { pageMeta } from "@/lib/site";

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
      path="/medicine-home-delivery"
      crumb="Medicine home delivery"
      eyebrow="Bengaluru · launching soon"
      title="Medicine home delivery"
      accent="from pharmacies near you."
      lead="MedMate is launching medicine home delivery across Bengaluru. Your order comes from a licensed neighbourhood pharmacy a short ride away, so you see each pharmacy’s price before you pay, prescription medicines are checked by a pharmacist, and you can track the rider to your door."
      cta="Join the waitlist"
      to="/home"
      screen={["/screens/tracking.webp", "Preview of live rider tracking in the MedMate app in development"]}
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
      faqs={[
        ["Does MedMate deliver medicines at home in Bengaluru yet?", "Not yet. MedMate is launching soon in Bengaluru. Join the waitlist with your pincode and we will message you when pharmacies near you go live."],
        ["Who delivers the medicines?", "Your order is packed by a licensed pharmacy near you and brought to your door by a MedMate rider or the pharmacy’s own staff, with live tracking and an OTP when you receive it."],
        ["Can I get prescription medicines delivered at home?", "Yes, against a valid prescription. Upload a clear photo; a registered pharmacist checks it before the medicines are dispensed. Without a valid prescription, prescription medicines are not supplied."],
        ["How much does medicine home delivery cost?", "Each pharmacy sets its medicine prices, which can be below MRP but never above it. The app shows the price and any delivery charge for your order before you pay."],
        ["How fast is delivery?", "Orders come from pharmacies a short distance from you, so most should reach you quickly. The app will show each pharmacy’s delivery time before you order."],
        ["Can I get medicines delivered late at night?", "That depends on which pharmacies near you are open. MedMate will show the pharmacies open now and how long each will take. Until then, see our guide to getting medicine late at night in Bengaluru, and for chest pain, trouble breathing or other emergencies call 112."],
        ["How do I pay?", "You will be able to pay by UPI, card or cash on delivery."],
      ]}
    />
  );
}
