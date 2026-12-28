// Copy for the pharmacy partner page. Source of truth: the founder's partner site
// (namma-medmate.netlify.app/namma, reviewed 2026-10-04). Unverified figures from that page
// (partner counts, testimonials, projected uplift, pin-code counts, third-party logos) are left out on purpose.

export const HERO_LIVE = ["GST billing and POS", "Stock, batch and expiry alerts", "Customers, refills and khata", "Reports to share with your CA"];
export const HERO_SOON = ["Your own online store", "Local delivery", "Doctor consultations in the app"];

export const DEVICES: [string, string][] = [["briefcase", "Desktop ERP"], ["card", "Tablet counter"], ["phone", "Phone on the move"], ["refill", "Realtime sync"]];

/** [icon, title, text, status] — status "soon" shows a Coming soon tag. */
export const PILLARS: [string, string, string, "soon" | "live"][] = [
  ["store", "Your digital storefront", "Your exact shop on the MedMate app: your name, your pricing, your brand. Nearby patients discover you and order online, and every customer stays yours.", "soon"],
  ["scooter", "Fast local delivery", "Local delivery through the shared MedMate rider network, or your own staff, with live tracking and OTP handover. No need to build your own delivery team.", "soon"],
  ["steth", "“Our Doctor, Your Medicine”", "Built-in teleconsultations for customers who need one: a registered doctor consults in the app and decides independently, and any prescription can be filled at your counter.", "soon"],
  ["card", "Unified ERP & POS", "Ring up walk-ins and online orders on one screen: fast GST billing, FEFO live inventory, batch and expiry alerts, purchases and one-tap distributor reorders.", "live"],
  ["user", "CRM, loyalty & khata", "Every sale becomes a relationship: patients and prescriptions on file, refill reminders, WhatsApp marketing, and credit khata for hospitals, wards and regulars.", "live"],
  ["percent", "Owner dashboard & insights", "Today’s sales, online-vs-counter split, top categories and stock-expiry alerts: the numbers to grow orders and cut wastage, on any device.", "live"],
];

export const TOOLKIT: [string, string, string][] = [
  ["card", "GST billing & POS", "Bill a customer in seconds. CGST and SGST are split for you, invoices can be printed or sent on WhatsApp, and you can sell loose tablets from a strip."],
  ["box", "Inventory & stock alerts", "Stock is tracked batch by batch, and the earliest expiry goes out first. You get a warning well before a batch expires or a fast-moving item runs short."],
  ["bag", "Purchases & goods inward", "Type in a distributor’s bill once: the stock goes up on its own and the GST you paid is kept aside as input credit."],
  ["refill", "Auto reorder & POs", "When stock runs low, the console builds a shortlist for each distributor. Check it, then send the purchase order with a couple of taps."],
  ["pin", "Rack & bin locations", "Give each medicine a shelf code. Staff see the code on screen and pick the item without searching."],
  ["tag", "Barcode & batch billing", "Scan the strip and the right batch is chosen for you, so the expiry date, price and stock count stay correct."],
  ["percent", "Reports & GST filing", "See what sold, what you earned and what is sitting unsold, then send the GST figures to your accountant in one tap."],
  ["rx-doc", "Prescription queue", "E-prescriptions land in one queue where your pharmacist checks and dispenses them, with Schedule H records kept as the law requires."],
  ["heart", "Hospital & ward module", "For pharmacies inside a hospital: ward-wise indents, admissions, a bed view and credit billing to the hospital account."],
];

export const STEPS: [string, string, string][] = [
  ["phone", "Book a free demo", "We spend about 20 minutes with you on a WhatsApp video call or at your counter, and note how your shop bills, stocks and buys today."],
  ["box", "We set you up", "We load your catalogue, GST details and staff logins, and move your old records across. Most shops are ready in about a week."],
  ["card", "Go live on the console", "From the first day you bill, track stock, keep customer records and give credit on the console. When online orders open in Bengaluru, your store is switched on the same day."],
  ["percent", "Grow with insights", "Use the reports to reorder better, write off less expired stock and bring patients back with refill reminders."],
];

/** Comparison: 1 = yes, 0 = no, 0.5 = partly, "soon" = coming soon. Columns: paper register, generic software, e-pharmacy / dark store, MedMate. */
export type Cell = 1 | 0 | 0.5 | "soon";
export const COMPARE_COLS = ["Paper register", "Generic pharmacy software", "Online pharmacy or delivery app", "MedMate"];
export const COMPARE: [string, Cell, Cell, Cell, Cell][] = [
  ["Fast GST billing & POS", 0, 1, 0, 1],
  ["Live inventory with expiry and restock alerts", 0, 0.5, 0, 1],
  ["Your own storefront and brand online", 0, 0, 0, "soon"],
  ["Fast delivery from a shop nearby", 0, 0, 0.5, "soon"],
  ["“Our Doctor, Your Medicine” teleconsultations", 0, 0, 0, "soon"],
  ["Your customers stay yours", 1, 1, 0, 1],
  ["Customer CRM, refills and loyalty", 0, 0.5, 0, 1],
  ["Hospital and ward credit (khata)", 0.5, 0.5, 0, 1],
  ["Local setup and WhatsApp support", 0, 0.5, 0, 1],
  ["One console for walk-in and online orders", 0, 0.5, 0, 1],
];

export type Plan = { name: string; price: number; line: string; plus?: string; features: string[]; popular?: boolean };
export const PLANS: Plan[] = [
  { name: "Essential", price: 499, line: "Billing, stock and an online store to start with.", features: ["Business dashboard", "Billing & GST invoices", "Sales history", "Inventory with expiry and restock alerts", "Purchase entry", "Online store (at launch)", "2 user logins"] },
  { name: "Care", price: 799, line: "Keep every patient close.", plus: "Essential", features: ["Prescriptions & customers", "Credit khata", "WhatsApp reminders & invoices", "Email support", "Up to 2 user logins"] },
  { name: "Growth", price: 1299, line: "Reports and reordering for a busy counter.", plus: "Care", popular: true, features: ["Reports & insights", "CRM & CA sharing", "Reorder & distributors", "Up to 3 user logins"] },
  { name: "Flagship", price: 1799, line: "Every module, including hospital billing.", plus: "Growth", features: ["Hospital billing & ward indents", "Self-order kiosk", "Rack & location", "Priority support", "3 to 4 user logins"] },
];

export const ECOSYSTEM: [string, string, string, "Live" | "Rolling out" | "Coming soon"][] = [
  ["box", "Distributor & pharma catalogues", "Medicine names, MRP, pack sizes and HSN codes arrive ready-made from distributors and companies, so your staff do not type them in.", "Rolling out"],
  ["shield", "Insurance & cashless claims", "Invoices set up for government health schemes and private insurers, so cashless patients pay less at your counter and your claims clear sooner.", "Coming soon"],
  ["upi", "Payments & UPI", "Take UPI, cards and cash at the counter, reconciled automatically into the day’s sales, with online collection ready for your store.", "Live"],
  ["id", "Compliance & data safety", "GST-ready invoicing, a Schedule H workflow, daily encrypted backups and role-based access. Your records are yours to export any time.", "Live"],
];

export const FAQS: [string, string][] = [
  ["How long does setup take?", "About a week for most shops. We move your current stock, distributors and GST details into the console, then train your staff over WhatsApp or in person."],
  ["Will I have to buy new computers or devices?", "No. Use the laptop, tablet or phone you have now: the laptop for the full back office, a tablet at the counter and your phone when you are away from the shop. For printed bills, an ordinary thermal printer is enough."],
  ["How much does the Partner console cost?", "Plans start at ₹499 a month (Essential) and go up to ₹1,799 a month (Flagship). Every plan is free for the first 3 months, with no setup fee and no lock-in. Pharmacies with two or more branches get a custom quote."],
  ["Is my shop’s data safe, and are the invoices GST-compliant?", "Yes. Every invoice follows GST rules, your records are encrypted and backed up each day, and you can download all of it whenever you like. We are working towards ISO 27001 and DPDP Act compliance."],
  ["Can I keep buying from my current distributors?", "Yes. You keep your distributors. The console simply records what you buy from them, tracks each batch and prepares the next order when stock runs low."],
  ["Can a neighbourhood pharmacy sell medicines online without building its own app?", "Yes. The MedMate Partner console gives your shop an online store under its own name, launching soon in Bengaluru, so you do not need to build or market an app. You keep your drug licence and your customers, your pharmacist checks every prescription before an order is packed, and orders arrive at your counter at your prices."],
  ["How does the online store work?", "Your online store is part of every plan and is launching soon in Bengaluru. Set up the console now and your shop goes live online the day it opens. Orders come straight to your counter at your prices, and every customer stays yours. We walk you through how online orders work in your free demo."],
  ["How does delivery work?", "Delivery starts with our Bengaluru launch. You can send orders with your own staff or with MedMate riders, and each one is tracked live and handed over with an OTP."],
  ["Is MedMate available for medical shops in Bangalore?", "Yes. MedMate is based in HSR Layout and is starting with pharmacies in Bangalore (Bengaluru). The Partner Console covers GST billing, stock, batch and expiry tracking and customer credit. Online orders will follow when the customer app launches."],
  ["Which areas do you cover?", "We are onboarding chemists across Bengaluru: south, east, north, west, central and greater Bengaluru, and expanding across Karnataka. Book a demo and we will tell you your area’s status."],
];
