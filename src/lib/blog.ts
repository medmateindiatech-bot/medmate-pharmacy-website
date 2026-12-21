import { MORE_POSTS } from "./posts-more";
import { SRC } from "./sources";

// Blog posts. Body text supports [label](/path) links and **bold**; see components/rich.tsx.
// Voice: plain words, numbers first (DESIGN.md §10). Medical posts end with a not-medical-advice line.

export type Topic = "customers" | "medicines" | "conditions" | "care" | "pharmacies";
export const TOPICS: Record<Topic, { name: string; blurb: string }> = {
  customers: { name: "Ordering on MedMate", blurb: "Prescriptions, delivery and getting the best price." },
  medicines: { name: "Know your medicines", blurb: "Salts, brands, labels, prescriptions and how to spot a fake." },
  conditions: { name: "Living with a condition", blurb: "Fever, diabetes, blood pressure: everyday, practical help." },
  care: { name: "Everyday care", blurb: "Storing medicines, seasons in Bengaluru and looking after the family." },
  pharmacies: { name: "For pharmacies", blurb: "Selling medicines online as a neighbourhood chemist." },
};

export type Block = { h?: string; p?: string[]; ul?: string[] };
export type Post = {
  slug: string;
  title: string;
  /** Shorter title for search results (50 characters or fewer) when `title` is too long to show in full. */
  seoTitle?: string;
  description: string;
  /** Two or three sentences that answer the title's question directly (shown first; quoted by search and AI answers). */
  answer: string;
  topic: Topic;
  date: string;
  updated?: string;
  minutes: number;
  keywords: string[];
  body: Block[];
  faq?: [string, string][];
  /** Official sources for facts in the post: [label, url]. */
  sources?: [string, string][];
  /** Name and role of the pharmacist or doctor who reviewed the post. Leave empty until someone has actually reviewed it. */
  reviewedBy?: string;
  /** Date (YYYY-MM-DD) the reviewer signed the post off. Shown in the byline and as lastReviewed in the schema. */
  reviewedOn?: string;
  /** Language of the post when it is not English (Hindi posts get Hindi page labels and inLanguage hi-IN). */
  lang?: "hi";
  /** App screen the closing call to action opens; pharmacy posts point to the partner page instead. */
  cta: { title: string; text: string; to: string } | "partner";
};

const NOT_ADVICE = "This article is general information, not medical advice. Always take medicines as your doctor or pharmacist advises.";

const BASE_POSTS: Post[] = [
  {
    slug: "sell-medicines-online-pharmacy-india",
    title: "How a neighbourhood pharmacy can sell medicines online in India",
    seoTitle: "How a pharmacy can sell medicines online in India",
    description: "A practical guide for chemists: the ways to take orders online, what the rules expect, and how the MedMate Partner console gets your shop ready for online orders and local delivery.",
    answer: "A neighbourhood pharmacy can sell online without building an app: join a hyperlocal network that shows your stock and prices to people nearby and sends a rider to your counter. You keep selling under your own retail drug licence, your pharmacist still checks every prescription, and you keep your customers.",
    topic: "pharmacies",
    date: "2026-10-04",
    updated: "2026-12-22",
    minutes: 6,
    keywords: ["sell medicines online", "pharmacy online India", "list pharmacy online", "online medical store", "pharmacy delivery app"],
    body: [
      { p: ["Customers who used to walk in now search on their phones first. If your shop does not show up when they search, they order from someone who does. The good news: going online no longer means building an app or hiring a delivery team."] },
      { h: "Three ways to take orders online", ul: [
        "**Phone and WhatsApp orders with your own delivery boy.** Cheap to start, but it only reaches people who already know you, and one delivery boy limits how many orders you can handle.",
        "**Large national e-pharmacies.** They hold their own stock in warehouses and deliver in a day or more. They compete with you rather than send you orders.",
        "**A hyperlocal network like MedMate.** Customers near your shop see your stock and prices and order in the app, and a rider collects from your counter. You keep your stock, your prices, your pharmacist and your customers' trust.",
      ] },
      { h: "What the rules expect", p: [
        "Every sale still happens under your retail drug licence, issued under the Drugs and Cosmetics Act, 1940 and its Rules. A registered pharmacist must check prescriptions before prescription-only medicines are dispensed, exactly as at the counter.",
        "Schedule H and H1 medicines need a valid prescription, and H1 sales go into your register. Schedule X medicines carry far stricter controls; check the current rules before offering any of them for delivery. Rules specific to online pharmacy sales have been drafted but are still evolving, so keep your licences current and take professional advice when they change. Our founder has written a longer, sourced walk-through of each rule: [how to sell medicine online in India legally](https://ronipaul.com/notes/how-to-sell-medicine-online-india-legally).",
      ] },
      { h: "How MedMate works for your pharmacy", ul: [
        "**One console from day one.** The [MedMate Partner console](/pharmacy-partner) runs GST billing, batch-wise inventory with expiry alerts, purchases, prescriptions, CRM and credit khata on the laptop, tablet or phone you already have.",
        "**Your own storefront (launching soon).** Your shop on the MedMate app, with your name, your prices and your brand. Customers nearby order from you, and every customer stays yours.",
        "**Fast local delivery (launching soon).** Use the shared MedMate rider network or your own staff, with live tracking and OTP handover.",
        "**“Our Doctor, Your Medicine” (launching soon).** Customers who need a consultation can talk to a registered doctor in the app. The doctor decides independently, and any prescription can be filled at your counter. Your pharmacist still checks it before packing.",
        "**You set your prices.** Your shop's prices show in the app, always within MRP, and every sale is billed by your pharmacy. The Partner console starts at ₹499 a month, with the first 3 months free.",
      ] },
      { h: "Getting started", p: ["Keep your drug licence, GST registration and pharmacist details handy (see the full [document checklist](/blog/documents-to-list-pharmacy-online)), then [book a free demo](/pharmacy-partner#register). There is no setup fee and no lock-in, and most pharmacies are live on the console in about 7 days, so you are ready the day online orders open."] },
    ],
    faq: [
      ["Do I need a separate licence to sell medicines online?", "You sell under your existing retail drug licence, and prescription rules apply exactly as at the counter. Rules specific to online sales are still evolving, so keep your licences current and check for changes."],
      ["Does MedMate hold its own stock?", "No. Neighbourhood pharmacies supply every order from their own stock, at their own prices."],
      ["What does the Partner console cost?", "Plans start at ₹499 a month (Essential) and go up to ₹1,799 a month (Flagship), each free for the first 3 months, with no setup fee and no lock-in. The online store is included in every plan."],
    ],
    sources: [SRC.dca, SRC.pci, SRC.gst],
    cta: "partner",
  },
  {
    slug: "pharmacy-software-vs-online-pharmacy-vs-delivery-apps",
    title: "Local pharmacy, online pharmacy or 10-minute delivery app: how they compare for a chemist",
    seoTitle: "Local pharmacy vs online pharmacy vs delivery apps",
    description: "A plain comparison for neighbourhood chemists: paper registers, ordinary billing software, large online pharmacies, 10-minute delivery apps and a hyperlocal network like MedMate. Who keeps the customer, the price and the stock.",
    answer: "Large online pharmacies and 10-minute delivery apps sell medicines from their own stock, so they compete with your counter for the same customers. Billing software runs your shop but does not bring you online orders. A hyperlocal network like MedMate does both: it runs your billing and stock today and, once it opens, sends nearby online orders to your shop at your prices.",
    topic: "pharmacies",
    date: "2026-12-12",
    minutes: 6,
    keywords: ["pharmacy software comparison", "local pharmacy vs online pharmacy", "e-pharmacy vs local chemist", "quick commerce medicines", "pharmacy billing software India", "sell medicines online pharmacy"],
    body: [
      { p: ["Most chemists today are asked the same question by customers, distributors and their own children: should the shop go online, and how? There are five common ways to run a pharmacy counter in India now. Each one answers a different part of that question."] },
      { h: "1. Paper register and a calculator", ul: [
        "**What it does well:** costs nothing, and every customer is yours.",
        "**Where it falls short:** no batch or expiry tracking, GST returns take hours, and stock runs out without warning. It brings no online orders.",
      ] },
      { h: "2. Ordinary pharmacy billing software", ul: [
        "**What it does well:** fast GST bills, stock and batch records, and reports for your CA. Prices in India range from a few hundred rupees a month to one-time licences of several thousand.",
        "**Where it falls short:** it runs the shop you already have. It does not put your shop in front of new customers online, and many tools still run on one desktop only.",
      ] },
      { h: "3. Large online pharmacies", ul: [
        "**What they do well:** wide range, home delivery across many cities, and steady discounts.",
        "**Where they fall short for you:** they hold their own stock in warehouses, set their own prices and keep the customer relationship. They compete with your counter rather than send you orders.",
      ] },
      { h: "4. 10-minute delivery apps", ul: [
        "**What they do well:** very fast delivery from stores close to the customer.",
        "**Where they fall short for you:** prescription medicines need a licensed pharmacy and a pharmacist's check, so these apps either run their own licensed stores or tie up with a few chemists on their terms. The customer still belongs to the app.",
      ] },
      { h: "5. A hyperlocal network like MedMate", ul: [
        "**Live today:** the [MedMate Partner console](/pharmacy-partner) runs GST billing, stock with batch and expiry alerts, purchases, prescriptions, customers and credit khata on the laptop, tablet or phone you already have.",
        "**Coming soon in Bengaluru:** your own store on the MedMate app, local delivery by MedMate riders or your own staff, and doctor consultations whose prescriptions can be filled at your counter.",
        "**What stays yours:** your drug licence, your stock, your prices (always within MRP) and your customers. MedMate holds no stock of its own.",
      ] },
      { h: "Side by side", ul: [
        "**Who holds the stock:** you (register, software, MedMate); the app or online pharmacy (the other two).",
        "**Who sets the price:** you (register, software, MedMate); the platform (the other two).",
        "**Who keeps the customer:** you (register, software, MedMate); the platform (the other two).",
        "**Brings you online orders:** online pharmacies and delivery apps do, but for themselves; MedMate will, for your shop, once it opens in your area.",
        "**Runs your billing and stock:** billing software and MedMate.",
      ] },
      { h: "Which one fits your shop", p: [
        "If you only want faster bills, any good billing software will do. If you also want customers near you to find and order from your shop online, without handing them to a platform, pick a tool that does both. The MedMate Partner console starts at ₹499 a month after 3 free months, with no setup fee and no lock-in. See [plans and features](/pharmacy-partner#pricing) or read [how a pharmacy can sell medicines online](/blog/sell-medicines-online-pharmacy-india).",
      ] },
    ],
    faq: [
      ["Do online pharmacies and delivery apps send orders to local chemists?", "Some tie up with a few chemists, but most sell from their own stock, at their own prices, to customers who belong to the app. A hyperlocal network sends each order to a licensed pharmacy near the customer."],
      ["Is MedMate a billing software or an online pharmacy?", "Both parts, for your shop. The Partner console is billing and stock software you can use today. Your shop's online store and local delivery on the MedMate app are coming soon in Bengaluru. MedMate does not hold stock or sell medicines itself."],
      ["How much does the MedMate Partner console cost?", "Plans run from ₹499 to ₹1,799 a month, each free for the first 3 months, with no setup fee and no lock-in."],
    ],
    cta: "partner",
  },
  {
    slug: "choose-pharmacy-billing-software-india",
    title: "How to choose pharmacy billing software in India: a checklist for chemists",
    seoTitle: "How to choose pharmacy billing software in India",
    description: "A 12-point checklist for medical store owners choosing billing software: GST and HSN, batch and expiry, Schedule H registers, purchases, khata, devices, backups, support and the real cost. Plus the red flags to avoid.",
    answer: "Good pharmacy billing software gets five things right: correct GST bills with HSN, batch and expiry; stock that tracks every batch and warns before it expires; quick purchase entry from distributor bills; credit khata and customer records; and your data backed up and exportable any time. Check the full yearly cost, including support and extra logins, and take a free trial on your own stock before you pay.",
    topic: "pharmacies",
    date: "2026-12-12",
    minutes: 7,
    keywords: ["pharmacy billing software", "best pharmacy billing software India", "medical store billing software", "pharmacy software checklist", "chemist billing software", "pharmacy management software India"],
    body: [
      { p: ["Most chemists change billing software only once or twice in their working life, because moving stock, distributors and years of bills is painful. So it pays to choose carefully. Use this checklist when you sit through a demo, and ask the seller to show each point on screen, not just say yes."] },
      { h: "1. GST bills that are right first time", ul: [
        "Every bill shows your GSTIN, invoice number, HSN code, batch, expiry, rate and GST amount.",
        "CGST and SGST split correctly, with IGST for out-of-state buyers such as hospitals in another state.",
        "Rates you can update yourself when the government changes them, as it did for medicines in 2025. See [what the 2025 GST cut changed](/blog/gst-on-medicines-2025-cut-pharmacy-guide).",
      ] },
      { h: "2. Batch and expiry tracking", ul: [
        "Stock held batch by batch, with the oldest expiry sold first (FEFO).",
        "Alerts for near-expiry and expired stock well before the date, so you can return it to the distributor in time. More in [how to cut expiry losses](/blog/reduce-expiry-losses-pharmacy).",
      ] },
      { h: "3. Fast counter billing", ul: [
        "Barcode scanning that picks the right batch.",
        "Loose-strip and loose-tablet selling without breaking your stock count.",
        "Search by brand and by salt, so staff can offer a same-salt option when a brand is out.",
      ] },
      { h: "4. Prescription and Schedule H records", p: ["The software should record prescription details for Schedule H and H1 sales and keep the H1 register the rules ask for. Read the [Schedule H, H1 and X guide](/blog/schedule-h-h1-x-drugs-pharmacist-guide) for what each schedule needs."] },
      { h: "5. Purchases in minutes, not hours", ul: [
        "Enter a distributor bill once and stock, batch, expiry, MRP and input GST all update.",
        "Purchase returns and expiry returns tracked against each distributor.",
      ] },
      { h: "6. Reorders", p: ["A low-stock list grouped by distributor, so a purchase order takes a couple of clicks instead of a walk around the shelves with a notebook."] },
      { h: "7. Customers and credit khata", ul: [
        "Customer history, refill reminders and prescriptions on file.",
        "Credit khata for regulars, clinics and hospitals, with clear dues and payment records.",
      ] },
      { h: "8. Works on the devices you already have", p: ["Ask whether it runs only on one desktop or also on a laptop, tablet and phone. Cloud software lets you check today’s sales from home; desktop-only software usually means paying for a separate mobile app or remote access."] },
      { h: "9. Your data stays yours", ul: [
        "Automatic daily backups, not a pen drive you must remember.",
        "A full export of stock, customers and bills in a common format, any time, without paying a fee. If a seller hesitates here, treat it as a warning.",
      ] },
      { h: "10. Support you can actually reach", p: ["Ask who sets you up, who migrates your old data, and how quickly someone answers on a busy evening. Support in your language, on WhatsApp or on-site, matters more than a long feature list."] },
      { h: "11. The real yearly cost", ul: [
        "Prices in India range from a few hundred rupees a month to one-time licences of several thousand rupees plus a yearly maintenance fee.",
        "Add up the whole year: subscription or licence, maintenance, extra user logins, a mobile app, data migration and any setup fee.",
        "Look for a free trial long enough to run a real month of billing on your own stock.",
      ] },
      { h: "12. Ready for online orders", p: ["Customers near you increasingly search and order on their phones. Software that can also put your shop online, under your own name and at your prices, saves you a second system later. Read [how a pharmacy can sell medicines online](/blog/sell-medicines-online-pharmacy-india)."] },
      { h: "Red flags", ul: [
        "No data export, or a fee to get your own data back.",
        "Long lock-in contracts or large upfront payments before you have tried it.",
        "GST rates you cannot change yourself.",
        "Per-login charges that only come up after you sign.",
      ] },
      { h: "Where MedMate fits", p: ["The [MedMate Partner console](/pharmacy-partner) runs GST billing, batch and expiry alerts, barcode and loose-strip billing, the prescription queue, purchases, reorders, customers and khata today, on any laptop, tablet or phone, with daily backups and export any time, and your own online store and local delivery are coming soon in Bengaluru. Plans run from ₹499 to ₹1,799 a month, the first 3 months are free, and there is no setup fee and no lock-in. For a wider view of the options, read [local pharmacy, online pharmacy or delivery app](/blog/pharmacy-software-vs-online-pharmacy-vs-delivery-apps)."] },
    ],
    faq: [
      ["What is the most important feature in pharmacy billing software?", "Correct GST bills with batch and expiry, and stock that tracks every batch. Get those two right and most other problems at the counter go away."],
      ["Is cloud pharmacy software safe?", "Good cloud software encrypts your data and backs it up every day, which is usually safer than a single shop computer. Ask the seller how backups work and whether you can export everything any time."],
      ["How much does pharmacy billing software cost in India?", "From a few hundred rupees a month for a subscription to one-time licences of several thousand rupees plus yearly maintenance. Compare the full yearly cost, not just the headline price."],
    ],
    cta: "partner",
  },
  {
    slug: "gst-on-medicines-2025-cut-pharmacy-guide",
    title: "GST on medicines after the 2025 cut: what changed for your pharmacy",
    seoTitle: "GST on medicines after the 2025 cut: pharmacy guide",
    description: "From 22 September 2025 most medicines moved from 12% to 5% GST and 36 life-saving drugs to nil. What it means for your bills, old stock with old MRPs, price lists and input credit.",
    answer: "Since 22 September 2025 most medicines carry 5% GST instead of 12%, and 36 life-saving drugs, including some for cancer and rare diseases, carry no GST. Packs already in the market did not have to be relabelled; manufacturers issue revised price lists, and pharmacies display them and sell at the lower price. Update the GST rate on every item in your billing software and check credit on stock bought at the old rate with your CA.",
    topic: "pharmacies",
    date: "2026-12-12",
    minutes: 5,
    keywords: ["GST on medicines", "GST rate on medicines 2025", "medicine GST 5%", "GST cut medicines pharmacy", "HSN 3004 GST rate", "old MRP stock GST"],
    body: [
      { p: ["The GST Council’s September 2025 changes were the biggest shift in medicine tax since GST began. Most counters updated their rates within days, but questions still come up at billing time, especially about older packs. Here is the plain version. For your own case, your CA has the final word."] },
      { h: "What changed on 22 September 2025", ul: [
        "**Most medicines: 12% to 5%.** The GST Council set a concessional 5% rate for drugs and medicines, apart from those placed at nil.",
        "**36 life-saving drugs: nil.** 33 drugs moved from 12% to nil, and 3 drugs for cancer, rare diseases and severe chronic conditions moved from 5% to nil.",
        "**Many medical devices and diagnostic kits** also moved to lower rates. Check each item’s current rate rather than assuming.",
      ] },
      { h: "Old packs with old MRPs", ul: [
        "Manufacturers did not have to recall, relabel or re-sticker stock already released before 22 September 2025. Stickering with the new MRP was allowed but optional.",
        "Instead, manufacturers issue revised price lists to distributors and retailers, and send them to the drug control authorities.",
        "Your job at the counter: keep the revised price lists on display and charge the revised, lower price, even if the pack shows the old MRP.",
      ] },
      { h: "What to check in your billing software", ul: [
        "The GST rate on every item in your product master: 5% for most medicines, nil for the listed life-saving drugs. One wrong rate repeats on every bill.",
        "The selling price on old-MRP packs follows the revised price list, not the printed MRP.",
        "Invoices dated from 22 September 2025 use the new rates.",
      ] },
      { h: "Input tax credit on older stock", p: ["Stock bought at 12% and sold at 5% can leave you with more input credit than you collect. How that credit is used or refunded depends on your situation, so take your purchase and sales report to your CA. Keep distributor bills clean and matched each month, as in our [GST billing guide](/blog/gst-billing-for-pharmacies-guide)."] },
      { h: "Keeping rates right without the stress", p: ["The [MedMate Partner console](/pharmacy-partner) lets you update the GST rate for an item or a whole category at once, prints bills with HSN, batch and expiry, and produces sales and purchase reports to share with your CA. Plans start at ₹499 a month after 3 free months. Choosing a system? See [how to choose pharmacy billing software](/blog/choose-pharmacy-billing-software-india)."] },
    ],
    faq: [
      ["What is the GST rate on medicines now?", "Since 22 September 2025, most medicines carry 5% GST, and 36 listed life-saving drugs carry no GST. Check the current rate for each product’s HSN code."],
      ["Do I have to re-sticker old medicine packs after the GST cut?", "No. Relabelling or stickering was made optional. Manufacturers issue revised price lists, and the pharmacy displays them and charges the lower price."],
      ["Can I sell an old pack at the MRP printed on it?", "Charge the revised price from the manufacturer’s updated price list, which reflects the lower GST, not the older printed MRP."],
    ],
    sources: [
      ["PIB: GST rate changes on medicines and healthcare (Sept 2025)", "https://pib.gov.in/PressReleasePage.aspx?PRID=2163785"],
      ["GST Council: FAQs on the September 2025 rate changes", "https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf"],
      ["Goods and Services Tax portal", "https://www.gst.gov.in"],
    ],
    cta: "partner",
  },
  {
    slug: "documents-to-list-pharmacy-online",
    title: "Documents you need to list your pharmacy online: a checklist",
    seoTitle: "Documents to list your pharmacy online",
    description: "Drug licence (Form 20 and 21), GST, pharmacist registration and more: the documents a chemist needs to set up the MedMate Partner console and sell medicines online.",
    answer: "To list a pharmacy online you need a valid retail drug licence (Form 20 and 21), your registered pharmacist's details, GST registration, PAN, a bank account and basic shop details. FSSAI registration helps if you also sell nutrition products.",
    topic: "pharmacies",
    date: "2026-10-04",
    minutes: 4,
    keywords: ["pharmacy documents", "drug licence Form 20 21", "list pharmacy online", "pharmacy registration online"],
    body: [
      { p: ["Onboarding goes quickest when your paperwork is ready. Here is what MedMate asks for, and why."] },
      { h: "Must have", ul: [
        "**Retail drug licence (Form 20 and Form 21).** Issued by your State Drugs Control Department. It must be valid and in the shop's name and address.",
        "**Registered pharmacist.** The name and State Pharmacy Council registration of the pharmacist who checks prescriptions.",
        "**GST registration.** Your GSTIN, for invoices and settlements.",
        "**PAN** of the business or proprietor.",
        "**Bank account.** A cancelled cheque or bank letter, for online payments once your store is live.",
        "**Shop details.** Address, opening hours, a contact number, and a photo of the shop front and counter.",
      ] },
      { h: "Good to have", ul: [
        "**Shop and establishment or trade licence** as required by your city.",
        "**FSSAI registration** if you also sell nutrition and health food products.",
        "**A stock list** exported from your billing software, so your catalogue goes live faster.",
      ] },
      { h: "What happens next", p: ["After a free demo, our team migrates your stock, distributor list and GST details and trains your staff on the [Partner console](/pharmacy-partner), usually within about 7 days. Billing, inventory and credit work from day one, and your online store switches on the day MedMate launches in your area. Read [how selling online works](/blog/sell-medicines-online-pharmacy-india) for the bigger picture."] },
    ],
    cta: "partner",
  },
  {
    slug: "order-medicines-online-with-prescription",
    title: "How to order prescription medicines online in Bengaluru",
    seoTitle: "Order prescription medicines online in Bengaluru",
    description: "How ordering a prescription medicine online works in India, and how it will work on MedMate: a valid prescription, a pharmacist’s check, and a licensed pharmacy near you.",
    answer: "You need a valid prescription from a registered doctor. Upload a clear photo of it when you order; a registered pharmacist checks it before the medicine is packed, and the pharmacy dispenses it under its licence. MedMate, launching soon in Bengaluru, will also offer consultations with a registered doctor who decides independently.",
    topic: "customers",
    date: "2026-10-04",
    updated: "2026-12-22",
    minutes: 5,
    keywords: ["order prescription medicines online", "upload prescription Bengaluru", "online pharmacy prescription"],
    body: [
      { p: ["Some medicines can only be sold against a valid prescription. That rule protects you, but it should not mean a trip across town when you are unwell. MedMate is launching soon in Bengaluru; here is how ordering a prescription medicine will work, from search to doorstep."] },
      { h: "1. Find your medicine", p: ["Search by the brand name on your strip or by the salt (the active ingredient), for example “Paracetamol 650”. Prescription-only medicines carry a red Rx tag, so you know before you add them. You can also [browse by category](/medicines)."] },
      { h: "2. Add your prescription", p: ["You will have two options:"], ul: ["**Upload your prescription:** take a clear photo of the whole page, with the doctor’s name, registration number, date and signature visible. A PDF works too. [More on uploading](/upload-prescription).", "**Book a consultation:** a registered doctor talks to you by audio or video and decides independently whether a prescription is right for you."] },
      { h: "3. Pick a pharmacy", p: ["MedMate will show the licensed pharmacies near you that stock your medicines, with each one’s total price, delivery charge and expected time. You choose the best deal or the fastest option."] },
      { h: "4. A pharmacist checks it", p: ["The pharmacy reviews the prescription before packing. Prescription items are only dispensed once it is verified."] },
      { h: "5. Track your rider", p: ["Once your order leaves the counter, follow the rider live on the map. Keep the pharmacy bill that comes with your medicines."] },
      { h: "Tips for a smooth order", ul: ["Check that the prescription is recent and the dose matches what you are ordering.", "Order regular medicines a day or two before you run out, and turn on refill reminders in the app.", "If a brand is out of stock, ask about a [same-salt alternative](/blog/generic-vs-branded-medicines-same-salt): the pharmacist can only substitute with your consent."] },
      { h: "Can I order a prescription medicine without a prescription?", p: ["No. Medicines in Schedule H and H1 can be sold only against a valid prescription from a registered doctor, and a registered pharmacist must check it before they are packed. Over-the-counter items, such as paracetamol or ORS, do not need one."] },
      { h: "Is a prescription from an online consultation valid?", p: ["Yes, when a registered doctor issues it under India’s Telemedicine Practice Guidelines, 2020. Like a paper prescription, it must show the doctor’s name, registration number, date and signature. Some medicines, such as those in Schedule X, cannot be prescribed in an online consultation. More in [are online prescriptions valid in India?](/blog/online-doctor-consultation-e-prescription-valid-india)"] },
      { h: "Can I read these steps in Hindi?", p: ["Yes. [Medicine online order kaise kare](/blog/medicine-online-order-kaise-kare) covers the same steps in Hindi."] },
      { p: [NOT_ADVICE] },
    ],
    sources: [SRC.dca, SRC.telemedicine, SRC.pci],
    cta: { title: "Order your prescription in minutes", text: "Scan to open MedMate, upload your prescription and choose a pharmacy near you.", to: "/upload-rx" },
  },
  {
    slug: "medicine-delivery-bengaluru",
    title: "Medicine delivery in Bengaluru: what to expect",
    description: "How fast medicines can reach you in Bengaluru, what affects delivery time and charges, and how to get medicines at home from a pharmacy near you with MedMate.",
    answer: "Hyperlocal delivery from a pharmacy a short distance away can reach you much faster than a warehouse order, often within the hour. Distance, stock, traffic and prescription checks change the time. MedMate, launching soon in Bengaluru, will show each pharmacy’s time and total before you pay.",
    topic: "customers",
    date: "2026-10-04",
    updated: "2026-12-03",
    minutes: 5,
    keywords: ["medicine delivery Bengaluru", "best medicine delivery app Bengaluru", "medicine home delivery Bangalore", "online pharmacy that delivers from local chemists", "pharmacy near me delivery", "fast medicine delivery"],
    body: [
      { p: ["Bengaluru has a chemist on almost every street, yet getting a medicine home when you are unwell, busy or caring for someone can still take an hour. Hyperlocal delivery closes that gap by sending a rider to a pharmacy that is already close to you. See how [medicine home delivery](/medicine-home-delivery) will work on MedMate."] },
      { h: "How fast can it be?", p: ["When the pharmacy is a short ride away, delivery can take minutes rather than days. MedMate is being built to show the expected time for every pharmacy before you pay, so you are never guessing, with standard delivery or a scheduled slot if you are not in a hurry."] },
      { h: "What affects delivery time", ul: ["**Distance.** Pharmacies within about 3 km are the quickest. Shops further away take longer and may cost a little more; the app tells you before you choose.", "**Stock.** If one shop does not have everything, one rider can collect from up to three nearby pharmacies.", "**Prescriptions.** Prescription items are packed once the prescription is verified. A doctor consultation takes about two minutes.", "**Traffic and weather.** Your rider’s live location is on the map the whole way."] },
      { h: "What it costs", p: ["Each pharmacy sets its own prices, often below MRP (here is [why that is allowed](/blog/why-pharmacies-sell-below-mrp)), and its own delivery charge, with free delivery above a set order value at many shops. MedMate shows the full total for each option before you pay, with no surprises at the door."] },
      { h: "How to choose a medicine delivery app in Bengaluru", p: ["There is no single best app for everyone ([types of medicine apps compared](/blog/medicine-delivery-apps-compared-bengaluru)). Large national apps carry a wide range; quick-commerce apps are quick for everyday health products; your neighbourhood chemist knows you and is close by. Check these five things before you order:"], ul: ["**A licensed pharmacy fills the order**, with a bill that shows the batch number and expiry.", "**A pharmacist checks your prescription** before prescription medicines are packed.", "**The total is clear before you pay**, including delivery and any fees.", "**The delivery time is realistic** for your area, not just a promise in the banner ([is 10-minute delivery realistic?](/blog/medicine-delivery-in-10-minutes-bengaluru)).", "**Someone answers** if a medicine is wrong, damaged or missing."] },
      { h: "Delivery from your local chemist", p: ["Most medicine apps pack orders in their own warehouse or partner store. MedMate works the other way round: the order is filled by a licensed neighbourhood pharmacy near you, and a MedMate rider brings it to your door. The pharmacist checks your [prescription](/upload-prescription), you [compare each shop’s price](/compare-medicine-prices) for the whole cart, and you can see [how to pay less for medicines](/blog/how-to-pay-less-for-medicines-bengaluru) before you choose. Need something after hours? Read [late-night medicine in Bengaluru](/blog/late-night-medicine-bengaluru)."] },
      { h: "Which areas will MedMate cover?", p: ["MedMate is launching in Bengaluru first. [Find your area](/bengaluru) and join the waitlist, and we will message you when pharmacies near you go live."] },
    ],
    faq: [
      ["Which is the best medicine delivery app in Bengaluru?", "It depends on what you need. Choose one where a licensed pharmacy fills the order, a pharmacist checks your prescription, and the full total and delivery time are shown before you pay. MedMate, launching soon in Bengaluru, delivers from licensed neighbourhood pharmacies near you."],
      ["Is there an online pharmacy in Bangalore that delivers from local chemists?", "Yes. MedMate, launching soon in Bengaluru, lets you order from licensed neighbourhood pharmacies near you; the shop packs the order and a MedMate rider delivers it."],
      ["How fast is medicine delivery in Bengaluru?", "From a pharmacy a short ride away, often within the hour. Distance, stock, prescription checks, traffic and weather all change the time."],
      ["Can I get medicines delivered at night in Bengaluru?", "Some pharmacies stay open late or all night. Our guide to late-night medicine in Bengaluru explains what to do after hours."],
    ],
    cta: { title: "Coming soon to your area", text: "Join the waitlist and we will message you when MedMate goes live near you.", to: "/home" },
  },
  {
    slug: "how-to-check-medicine-is-genuine",
    title: "How to check if a medicine is genuine",
    description: "Seven simple checks to spot fake or tampered medicines: the pack, batch number, expiry, QR code, seal and bill, and why buying from a licensed pharmacy matters.",
    answer: "Buy from a licensed pharmacy and keep the bill, then check the pack: clean printing, a batch number and expiry date, an intact seal, the MRP and the maker's address. For India's top 300 brands, scan the QR code on the pack to confirm the details.",
    topic: "medicines",
    date: "2026-10-04",
    minutes: 4,
    keywords: ["genuine medicine check", "fake medicine India", "medicine QR code", "batch number expiry"],
    body: [
      { p: ["Fake and substandard medicines are a real risk, especially when they are bought from unknown sellers. A few quick checks, every time, go a long way."] },
      { h: "Seven checks before you open the pack", ul: [
        "**Buy from a licensed pharmacy** and ask for a bill that shows the batch number. Every MedMate order will come from a licensed shop, with its bill.",
        "**Look at the print.** Spelling mistakes, blurred text or faded colours are warning signs. Compare with a pack you bought before.",
        "**Find the batch number, manufacturing date and expiry date.** They must be printed clearly, not stuck on with a label.",
        "**Scan the QR code.** India’s top-selling 300 medicine brands must carry a QR code (since August 2023). Scanning it shows the product name, manufacturer, batch and dates.",
        "**Check the seal.** Bottles and tubes should be sealed; strips should not be torn or re-glued.",
        "**Check the MRP and manufacturer address.** Both must be on the pack. You should never pay more than the MRP.",
        "**Look at the medicine itself.** If tablets are broken, discoloured or smell different from usual, do not take them.",
      ] },
      { h: "If something looks wrong", p: ["Do not take the medicine. Keep the pack and the bill, and show them to the pharmacist. You can also report suspected fake medicines to your State Drugs Control Department."] },
      { p: [NOT_ADVICE] },
    ],
    cta: { title: "Order from licensed pharmacies only", text: "Every MedMate order comes from a licensed pharmacy, with a bill.", to: "/home" },
  },
  {
    slug: "why-pharmacies-sell-below-mrp",
    title: "MRP explained: why pharmacies can sell medicines below MRP",
    seoTitle: "Why pharmacies can sell medicines below MRP",
    description: "What the maximum retail price on a medicine pack means, how price controls work in India, and why the same medicine can cost less at one pharmacy than another.",
    answer: "MRP is the maximum retail price, including taxes. A pharmacy can never charge more than the MRP, but it is free to charge less, which is why the same medicine costs different amounts at different shops.",
    topic: "medicines",
    date: "2026-10-04",
    minutes: 4,
    keywords: ["medicine MRP", "medicine price India", "discount on medicines", "NPPA price control"],
    body: [
      { p: ["Every medicine pack in India shows an MRP, the maximum retail price. As the name says, it is a ceiling, not a fixed price."] },
      { h: "What the MRP includes", p: ["The MRP includes all taxes. No pharmacy may charge you more than the MRP printed on the pack, but any pharmacy may charge less."] },
      { h: "Price controls on essential medicines", p: ["For many essential medicines, the government sets a ceiling price through the National Pharmaceutical Pricing Authority (NPPA) under the Drugs (Prices Control) Order. Manufacturers must keep the MRP of these medicines at or below that ceiling."] },
      { h: "Why prices differ from shop to shop", ul: ["Pharmacies buy at different rates depending on their suppliers and volumes.", "Some shops pass on more of their margin as a discount to win regular customers.", "Different brands of the [same salt](/blog/generic-vs-branded-medicines-same-salt) can have very different MRPs; compare them on our [generic name pages](/generic)."] },
      { h: "How MedMate will help you compare", p: ["When it launches, MedMate will show each nearby pharmacy’s price for your whole cart, together with its delivery charge and time, so you can choose the best total rather than the lowest single item. Every [medicine page](/medicines) on this site shows the MRP as a reference. More on [comparing medicine prices across pharmacies](/compare-medicine-prices)."] },
    ],
    cta: { title: "Compare prices near you", text: "Scan to see what each nearby pharmacy charges for your cart.", to: "/home" },
  },
  {
    slug: "generic-vs-branded-medicines-same-salt",
    title: "Generic vs branded medicines: what “same salt” means",
    seoTitle: "Generic vs branded medicines: same salt explained",
    description: "Why two medicines with different names can contain the same active ingredient, how to read the composition on the pack, and when a substitute is appropriate.",
    answer: "Two medicines with the same salt, strength and form are meant to work the same way, even if the brand names and prices differ. Check the composition, strength and type of tablet before switching, and ask your doctor first for medicines like epilepsy, thyroid or blood thinners.",
    topic: "medicines",
    date: "2026-10-04",
    minutes: 5,
    keywords: ["generic vs branded medicine", "same salt medicine", "medicine substitute", "medicine composition"],
    body: [
      { p: ["Walk into any chemist and you will find several brands for the same medicine, often at very different prices. The reason is the salt, the active ingredient that does the work."] },
      { h: "Brand name and salt name", p: ["Every medicine has a composition printed on the pack, for example “Paracetamol (650mg)” or “Telmisartan (40mg) + Metoprolol Succinate (47.5mg)”. The brand name is what a company calls its product. Two brands with the same salts, in the same strength and the same form, are meant to work the same way. Our [medicines by generic name](/generic) pages list every brand we carry for common salts, such as [paracetamol](/generic/paracetamol), [metformin](/generic/metformin) and [telmisartan](/generic/telmisartan), compared by strength and MRP."] },
      { h: "Why prices differ", p: ["Brands differ in marketing, packaging and company pricing. Prices are also shaped by price controls on many essential medicines, which is why the MRP is printed on every pack and no pharmacy may charge more than it. Read more in [MRP explained](/blog/why-pharmacies-sell-below-mrp). Government Jan Aushadhi Kendras sell generics at especially low prices; see the [Jan Aushadhi Kendra guide](/blog/jan-aushadhi-kendra-bengaluru)."] },
      { h: "What to check before switching", ul: ["Same salt or salts, with the same strength per tablet or per 5 ml.", "Same form: a sustained-release (SR, ER, PR or OD) tablet is not the same as a regular tablet.", "Same route: a syrup is not a drop, and a cream is not an ointment.", "For some medicines, such as those for epilepsy, thyroid or blood thinning, doctors may prefer you stay on one brand. Ask before switching."] },
      { h: "How substitutes work on MedMate", p: ["Every [medicine page](/medicines) on this site lists other products with the same composition. If your pharmacy does not stock a brand, the pharmacist can offer a same-salt alternative, but only with your consent. You always see the price before you agree, and you can [compare prices across nearby pharmacies](/compare-medicine-prices)."] },
      { p: [NOT_ADVICE] },
    ],
    cta: { title: "Compare prices on the same salt", text: "MedMate shows the price at each pharmacy near you. Scan to open the app.", to: "/home" },
  },
  {
    slug: "how-to-store-medicines-at-home",
    title: "How to store medicines at home the right way",
    description: "Simple rules for storing tablets, syrups, insulin and eye drops at home in Indian weather, checking expiry dates and keeping medicines safe from children.",
    answer: "Keep medicines in their original pack in a cool, dry cupboard away from sunlight, the stove and the bathroom. Follow the label: insulin and some eye drops go in the fridge (2°C to 8°C), never the freezer. Check expiry dates every few months.",
    topic: "care",
    date: "2026-10-04",
    minutes: 4,
    keywords: ["how to store medicines", "medicine storage temperature", "insulin storage", "medicine expiry"],
    body: [
      { p: ["Medicines work best when they are stored the way the label says. Heat, humidity and sunlight can weaken them long before the expiry date, and Indian summers are hard on a medicine cabinet."] },
      { h: "Read the label first", p: ["Most packs say “Store below 25°C” or “Store below 30°C”, “Protect from light and moisture”. Some, like insulin and certain eye drops or vaccines, say “Store in a refrigerator (2°C to 8°C)”. Follow what is printed; it is specific to that product."] },
      { h: "Good places and bad places", ul: ["**Good:** a closed cupboard in a cool, dry room, away from the stove and windows.", "**Bad:** the bathroom (steam and humidity), the kitchen counter near the stove, a car dashboard or a sunny windowsill.", "Fridge items go in the main body of the fridge, not the freezer and not the door if it gets warm. Never freeze insulin."] },
      { h: "Keep the original pack", p: ["The strip or bottle protects the medicine and carries the name, batch number and expiry date. Cutting strips apart can remove the expiry date, so keep at least one intact edge. Here is [how to check a pack is genuine](/blog/how-to-check-medicine-is-genuine)."] },
      { h: "Check expiry dates regularly", ul: ["Go through your medicines every few months and set aside anything past its expiry date.", "Eye drops and some syrups have a shorter life once opened; the label usually says how long, often about four weeks.", "Do not use a medicine that has changed colour, smell or texture, even if it is in date."] },
      { h: "Keep medicines away from children", p: ["Store medicines up high and out of sight, in child-resistant containers where possible. Never call medicine “sweets” in front of children."] },
      { h: "Track what you have", p: ["MedMate’s medicine schedule, coming with the app, will count the doses left in each pack and remind you to refill before you run out, for you and your family."] },
      { p: ["This article is general information, not medical advice. Ask your pharmacist how to store a specific medicine."] },
    ],
    cta: { title: "Never run out of a regular medicine", text: "Add your medicines to MedMate’s schedule and get dose and refill reminders.", to: "/schedule" },
  },
];

/** Blog order: the first post is featured on /blog; Home shows the first three non-pharmacy posts. */
const ORDER = [
  "how-to-read-a-prescription-od-bd-tds-meaning", "paracetamol-500-vs-650-difference", "child-fever-at-night-what-to-do",
  "order-medicines-online-with-prescription", "medicine-delivery-bengaluru", "never-run-out-of-diabetes-medicines",
  "blood-pressure-medicines-why-not-skip", "monsoon-health-bengaluru-medicines-to-keep-at-home", "how-to-check-medicine-is-genuine",
  "why-pharmacies-sell-below-mrp", "generic-vs-branded-medicines-same-salt", "online-doctor-consultation-e-prescription-valid-india",
  "abha-health-id-how-to-create", "late-night-medicine-bengaluru", "how-to-store-medicines-at-home",
  "sell-medicines-online-pharmacy-india", "documents-to-list-pharmacy-online", "schedule-h-h1-x-drugs-pharmacist-guide",
  "reduce-expiry-losses-pharmacy", "gst-billing-for-pharmacies-guide",
];
const ALL = [...BASE_POSTS, ...MORE_POSTS];
export const POSTS: Post[] = [...ORDER.map((slug) => ALL.find((p) => p.slug === slug)!).filter(Boolean), ...ALL.filter((p) => !ORDER.includes(p.slug))];

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);
export const related = (post: Post, n = 3) =>
  [...POSTS.filter((p) => p.slug !== post.slug && p.topic === post.topic), ...POSTS.filter((p) => p.slug !== post.slug && p.topic !== post.topic)].slice(0, n);
/** Heading anchors for the table of contents. */
export const anchor = (h: string) => h.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

/** Articles to suggest on a medicine category or medicine page (category id as in the app). */
const BY_CATEGORY: Record<string, string[]> = {
  fever: ["paracetamol-500-vs-650-difference", "child-fever-at-night-what-to-do", "monsoon-health-bengaluru-medicines-to-keep-at-home"],
  cold: ["cough-syrup-dry-vs-chesty-cough", "monsoon-health-bengaluru-medicines-to-keep-at-home", "child-fever-at-night-what-to-do"],
  respiratory: ["cough-syrup-dry-vs-chesty-cough", "monsoon-health-bengaluru-medicines-to-keep-at-home", "late-night-medicine-bengaluru"],
  diabetes: ["check-blood-sugar-at-home-glucometer", "never-run-out-of-diabetes-medicines", "how-to-store-medicines-at-home", "how-to-read-a-prescription-od-bd-tds-meaning"],
  heart: ["check-blood-pressure-at-home", "blood-pressure-medicines-why-not-skip", "how-to-read-a-prescription-od-bd-tds-meaning", "generic-vs-branded-medicines-same-salt"],
  devices: ["check-blood-pressure-at-home", "blood-pressure-medicines-why-not-skip", "never-run-out-of-diabetes-medicines", "child-fever-at-night-what-to-do"],
  baby: ["child-fever-at-night-what-to-do", "how-to-store-medicines-at-home", "late-night-medicine-bengaluru"],
  firstaid: ["monsoon-health-bengaluru-medicines-to-keep-at-home", "late-night-medicine-bengaluru", "how-to-store-medicines-at-home"],
  stomach: ["acidity-heartburn-antacids", "ors-how-to-use-dehydration", "monsoon-health-bengaluru-medicines-to-keep-at-home", "how-to-read-a-prescription-od-bd-tds-meaning", "generic-vs-branded-medicines-same-salt"],
  eye: ["how-to-store-medicines-at-home", "how-to-check-medicine-is-genuine", "how-to-read-a-prescription-od-bd-tds-meaning"],
};
const DEFAULT_READS = ["how-to-read-a-prescription-od-bd-tds-meaning", "generic-vs-branded-medicines-same-salt", "how-to-check-medicine-is-genuine"];
/** Guides for a medicine page: one written for that product type first (e.g. pregnancy tests), then its category's. */
const BY_NAME: [RegExp, string][] = [[/pregnan/i, "pregnancy-test-kit-how-to-use"], [/blood pressure monitor|bp monitor/i, "check-blood-pressure-at-home"], [/test strip|glucomet|blood sugar/i, "check-blood-sugar-at-home-glucometer"], [/\bors\b|electral/i, "ors-how-to-use-dehydration"], [/antacid|digene|gelusil|\beno\b|pantoprazole|omeprazole|rabeprazole/i, "acidity-heartburn-antacids"], [/cough/i, "cough-syrup-dry-vs-chesty-cough"]];
export const postsForProduct = (name: string, cat: string, n = 3) =>
  [...new Set([...BY_NAME.filter(([re]) => re.test(name)).map(([, slug]) => slug), ...(BY_CATEGORY[cat] ?? DEFAULT_READS)])].slice(0, n).map((slug) => POSTS.find((p) => p.slug === slug)!).filter(Boolean);
export const postsForCategory = (cat: string, n = 3) => (BY_CATEGORY[cat] ?? DEFAULT_READS).slice(0, n).map((slug) => POSTS.find((p) => p.slug === slug)!).filter(Boolean);
