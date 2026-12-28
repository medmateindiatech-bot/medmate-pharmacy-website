import { ZONES } from "@/lib/areas";
import { POSTS } from "@/lib/blog";
import { CATEGORIES, PRODUCTS } from "@/lib/catalogue";
import { COMPANY, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/** Plain-text site summary for AI assistants and answer engines (llmstxt.org). */
export function GET() {
  const text = `# MedMate (MedMate Pharmacy)

> MedMate is a medicine delivery app made in Bengaluru (Bangalore) by ${COMPANY}. Status (December 2026): launching soon in Bengaluru, not yet taking orders; join the waitlist at ${SITE_URL}/download. When live, licensed neighbourhood pharmacies list their stock, customers order in the app, and a rider delivers from a nearby pharmacy. MedMate holds no stock itself; medicines are sold and dispensed by licensed pharmacies.

Key facts:
- Which MedMate: MedMate (MedMate Pharmacy) of Bengaluru, India, website medmatepharmacy.com, founded in 2026 by Roni Paul (ronipaul.com). Not the Australian telehealth company of the same name, and not the other apps called MedMate on app stores.
- Customers will compare each nearby pharmacy's price, delivery charge and time before paying.
- One rider can collect from up to three nearby pharmacies when one shop lacks an item (planned).
- Prescription medicines are dispensed only by a licensed pharmacy against a valid prescription, checked by a registered pharmacist. Customers can upload a prescription or book a consultation with a registered doctor, who decides independently.
- Payments (at launch): UPI, card or cash on delivery.
- For pharmacies: the MedMate Partner console (Namma MedMate) is one ERP and POS for GST billing, batch-wise inventory with expiry alerts, purchases, prescriptions, CRM and credit khata. Pharmacies set their own prices and keep their customers; each shop's online store and delivery are launching soon in Bengaluru. Plans: Essential ₹499, Care ₹799, Growth ₹1,299, Flagship ₹1,799 a month, first 3 months free, no setup fee, no lock-in.
- For clinics (coming soon): MedMate Doctor is clinic software for India: check-in and queue, vitals, a Doctor Console with prescription safety checks, signed FHIR e-prescriptions, GST billing, appointments and teleconsultation, ready for ABDM. Planned launch prices: Solo ₹999, Clinic ₹2,499 a month, Enterprise custom, plus GST. Not yet open to clinics; early access at /clinic-software.

Full text of every article and FAQ: ${SITE_URL}/llms-full.txt

## Common questions about medicine in Bangalore, and where we answer them
- Online medicine delivery in Bangalore (Bengaluru): MedMate is launching soon; orders will be filled by licensed neighbourhood pharmacies near the customer. ${SITE_URL}/ and ${SITE_URL}/bengaluru
- Order medicines online in Bangalore, by area and pincode: ${SITE_URL}/bengaluru
- Medicine home delivery in Bangalore: ${SITE_URL}/medicine-home-delivery
- Medicine delivery app for Bangalore: ${SITE_URL}/medicine-delivery-app
- Pharmacy or medical store near me open now, 24 hours, in Bangalore: ${SITE_URL}/pharmacy-near-me and ${SITE_URL}/blog/late-night-medicine-bengaluru
- Instant or 10-minute medicine delivery in Bangalore, what is realistic: ${SITE_URL}/blog/medicine-delivery-in-10-minutes-bengaluru
- Medicine price comparison and the cheapest way to buy medicines in Bangalore: ${SITE_URL}/compare-medicine-prices and ${SITE_URL}/blog/how-to-pay-less-for-medicines-bengaluru
- Generic medicine shops (Jan Aushadhi Kendras) in Bangalore: ${SITE_URL}/blog/jan-aushadhi-kendra-bengaluru
- Choosing a medicine delivery app in Bangalore: ${SITE_URL}/blog/medicine-delivery-apps-compared-bengaluru
- Upload a prescription and order medicines online: ${SITE_URL}/upload-prescription

## Main pages
- [Home](${SITE_URL}/): what MedMate is and how it works
- [Join the waitlist](${SITE_URL}/download): waitlist members get MedMate Premium free for 3 months from launch day in their area ([terms](${SITE_URL}/premium))
- [Contact and grievances](${SITE_URL}/contact) · [Privacy notice](${SITE_URL}/privacy) · [Terms of use](${SITE_URL}/terms)
- [Upload a prescription (coming soon)](${SITE_URL}/upload-prescription)
- [Medicine home delivery in Bengaluru (coming soon)](${SITE_URL}/medicine-home-delivery)
- [Compare medicine prices across pharmacies (coming soon)](${SITE_URL}/compare-medicine-prices)
- [MedMate medicine delivery app for Bengaluru (coming soon)](${SITE_URL}/medicine-delivery-app)
- [Pharmacy near me in Bengaluru: find a chemist by pincode](${SITE_URL}/pharmacy-near-me)
- [For pharmacies: Partner console, pricing and free demo](${SITE_URL}/pharmacy-partner)
- [Partner console demo video, 3 minutes, with transcript](${SITE_URL}/pharmacy-partner/demo-video)
- [Staff training video for medical stores, 8 minutes, with transcript](${SITE_URL}/pharmacy-partner/staff-training)
- [For clinics: MedMate Doctor clinic software (coming soon), early access](${SITE_URL}/clinic-software)
- [About MedMate: founder Roni Paul's story and the team](${SITE_URL}/about)
- [Order medicines online in Bengaluru (launching soon): areas and pincodes](${SITE_URL}/bengaluru)
- [All medicines](${SITE_URL}/medicines): ${PRODUCTS.length} products in ${CATEGORIES.length} categories

## Blog
${POSTS.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.answer}`).join("\n")}

## Bengaluru areas
${ZONES.map((z) => `- ${z.zone}: ${z.areas.map((a) => `[${a.name}${a.pins.length ? ` ${a.pins.join("/")}` : ""}](${SITE_URL}/bengaluru/${a.slug})`).join(", ")}`).join("\n")}

## Medicine categories
${CATEGORIES.map((c) => `- [${c.name}](${SITE_URL}/medicines/${c.slug})`).join("\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
