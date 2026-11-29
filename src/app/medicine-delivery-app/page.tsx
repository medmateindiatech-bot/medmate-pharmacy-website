import Link from "next/link";
import { FeatureLanding } from "@/components/feature";
import { Heading, Icon } from "@/components/ui";
import { pageMeta } from "@/lib/site";

// Search and AI landing page for "medicine delivery app" (about 9,900 searches a month in India, rising) and the
// tracked AI prompt "best medicine delivery app in Bengaluru" (Veritas, 29 Nov 2026).
export const metadata = {
  ...pageMeta({
    title: ["Medicine delivery app for Bengaluru pharmacies", "Medicine delivery app for Bengaluru"],
    description:
      "MedMate is a medicine delivery app for Bengaluru: order from licensed pharmacies near you, compare their prices, upload a prescription and track the rider.",
    path: "/medicine-delivery-app",
  }),
  keywords: ["medicine delivery app", "medicine delivery app Bangalore", "best medicine delivery app Bengaluru", "online pharmacy app", "pharmacy app India", "MedMate app"],
};

const FEATURES: [string, string, string, string][] = [
  ["store", "Compare nearby pharmacies", "See every nearby licensed pharmacy’s price for your order before you pay.", "/compare-medicine-prices"],
  ["rx-up", "Upload a prescription", "Snap your prescription; a pharmacist checks it before anything is packed.", "/upload-prescription"],
  ["scooter", "Home delivery, tracked", "A rider brings your order with live tracking and an OTP at the door.", "/medicine-home-delivery"],
  ["user", "Talk to a doctor", "Book a consultation with a registered doctor who decides independently.", "/doctor-consultation"],
  ["refill", "Refill reminders", "Save regular medicines and get dose and refill reminders for the family.", "/blog/never-run-out-of-diabetes-medicines"],
  ["search", "Medicine information", "Composition, uses, side effects and MRP for every medicine, in plain language.", "/medicines"],
];

export default function MedicineDeliveryApp() {
  return (
    <FeatureLanding
      path="/medicine-delivery-app"
      crumb="Medicine delivery app"
      eyebrow="Android and iPhone · launching soon"
      title="The medicine delivery app"
      accent="built on your local chemist."
      lead="MedMate is a medicine delivery app for Bengaluru. Instead of shipping from a distant warehouse, it sends your order to licensed neighbourhood pharmacies near you, shows what each one charges, and has a rider bring the medicines to your door with live tracking. It is launching soon on Android and iPhone; join the waitlist to be first."
      cta="Join the waitlist"
      to="/home"
      screen={["/screens/home.webp", "Preview of the MedMate app home screen in development"]}
      steps={[
        ["search", "Find your medicines", "Search by brand or salt, browse by category, or upload a prescription."],
        ["store", "Choose a pharmacy", "Compare nearby licensed pharmacies on price, delivery time and charge."],
        ["rx-doc", "Pharmacist check", "Prescription medicines are checked by a registered pharmacist before packing."],
        ["scooter", "Track it home", "Follow the rider live and confirm the handover with an OTP."],
      ]}
      points={[
        ["pin", "Local, not a warehouse", "Orders come from pharmacies a short ride away, so they can reach you faster than a courier."],
        ["shield", "Licensed and billed", "Every order is filled by a licensed retail pharmacy, with a proper bill, at or below MRP."],
        ["user", "For the whole family", "Keep prescriptions, reminders and orders for parents and children in one place."],
      ]}
      extra={
        <section aria-labelledby="features" className="flex flex-col gap-6">
          <Heading eyebrow="In the app" title="Everything for your" accent="medicines" />
          <ul id="features" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(([ic, t, s, href]) => (
              <li key={t}>
                <Link href={href} className="lift group flex h-full flex-col gap-3 rounded-2xl border border-line p-5">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-forest text-gold"><Icon name={ic} size={20} /></span>
                  <span className="text-[17px] font-bold leading-6 group-hover:text-green-700">{t}</span>
                  <span className="text-[15px] leading-6 text-ink-2">{s}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      }
      faqs={[
        ["What is the best medicine delivery app in Bengaluru?", "It depends on what matters to you. MedMate, launching soon, is built for Bengaluru: it orders from licensed pharmacies near you, shows each one’s price before you pay, and tracks the rider to your door. Whichever app you use, check that it supplies from licensed pharmacies and gives you a proper bill."],
        ["Is the MedMate app available yet?", "Not yet. MedMate is launching soon in Bengaluru on Android and iPhone. Join the waitlist and we will message you when it is live in your area."],
        ["How is MedMate different from other medicine apps?", "Your order is filled by a licensed neighbourhood pharmacy close to you rather than a distant warehouse, and you can compare what nearby pharmacies charge before you choose one."],
        ["Can I order prescription medicines on the app?", "Yes, against a valid prescription. Upload a clear photo; a registered pharmacist checks it before the medicines are dispensed."],
        ["How will I pay?", "You will be able to pay by UPI, card or cash on delivery."],
        ["I own a pharmacy. Can I join?", "Yes. Pharmacies can use the MedMate Partner console for billing and inventory today and go live on the app when it launches. See the page for pharmacies."],
      ]}
    />
  );
}
