// Sub-pages of /pharmacy-partner, one per kind of pharmacy (Dec 2026).
// They carry the parts of the old Namma MedMate site (nammamedmate.com) that medmatepharmacy.com did not have yet,
// rewritten in our own words so the two sites never share text. Left out on purpose: partner counts, named
// testimonials, third-party brand names, delivery-time promises, city launch lists and any claim that MedMate
// itself is a pharmacy or holds a drug licence. Plan names and prices must match PLANS in partner.ts.

export type PartnerPage = {
  slug: string;
  /** Short label for cards and breadcrumbs. */
  label: string;
  icon: string;
  /** Title options for <title>, tried in order until one fits. */
  meta: string[];
  description: string;
  eyebrow: string;
  h1: string;
  accent: string;
  intro: string;
  /** The everyday problem this kind of shop has. */
  problem: { title: string; text: string };
  features: { title: string; lead: string; items: [string, string, string][] };
  steps?: { title: string; lead: string; items: [string, string][] };
  /** Optional two-column "today / at launch" block. */
  status?: { today: [string, string][]; launch: [string, string][] };
  reasons?: { title: string; items: [string, string][] };
  plan: { name: string; text: string };
  faq: [string, string][];
  /** Blog slugs to read next. */
  reading: string[];
};

export const PARTNER_PAGES: PartnerPage[] = [
  {
    slug: "online-store",
    label: "Selling online",
    icon: "store",
    meta: ["Online store for your pharmacy: sell medicines online", "Sell medicines online from your own pharmacy", "Online store for pharmacies"],
    description: "How a neighbourhood pharmacy will sell medicines online with MedMate in Bengaluru: your own store in the MedMate app, orders at your counter, delivery by your staff or MedMate riders.",
    eyebrow: "For pharmacies · Selling online",
    h1: "Sell medicines online from the shop",
    accent: "you already run",
    intro: "Online selling is not live yet. It opens with the MedMate customer app in Bengaluru. Shops that set up the MedMate Partner console before then are switched on the same day, with their stock and prices already in place. Here is exactly how it will work.",
    problem: {
      title: "Your customers did not leave. They started ordering on their phones.",
      text: "Families who have bought from you for years now open an app when they need a strip of tablets, and the app sends the order to a warehouse across the city. The medicine they wanted was on your shelf, a few streets away. What was missing was a way for them to order from you, see that you have it, and get it brought home. That is the gap the MedMate online store closes, without you building a website or an app of your own.",
    },
    status: {
      today: [
        ["GST billing and POS", "Counter billing with correct tax splits and invoices you can print or send on WhatsApp."],
        ["Stock with expiry warnings", "Batch-wise stock, with a warning before anything expires or runs short."],
        ["Purchases and reorders", "Distributor bills update stock, and low-stock lists turn into purchase orders."],
        ["Customers and refills", "Patients and prescriptions on file, with reminders when a refill is due."],
        ["Credit and khata", "Running accounts for regulars, hospitals and wards, with statements."],
        ["Reports for your accountant", "Sales, profit and GST figures ready to share."],
      ],
      launch: [
        ["Your storefront in the MedMate app", "Your shop, under its own name, shown to people nearby with your live stock and prices."],
        ["Home-delivery orders", "A customer orders, and the order appears in your console to accept, bill and pack."],
        ["Delivery your way", "Send it with your own staff or with a MedMate rider, tracked live and handed over with an OTP."],
        ["Online sales reports", "Online and counter sales side by side, your top online categories and who orders again."],
      ],
    },
    steps: {
      title: "How an online order will reach you",
      lead: "Four steps, from the day online selling opens in your area.",
      items: [
        ["Your shop goes live", "When we open in your area, your pharmacy appears in the MedMate app with the stock and prices already in your console. There is nothing extra to upload."],
        ["The order lands at your counter", "A customer nearby places an order. It shows up in the same console you bill on. You check it, bill it in one tap and pack it."],
        ["It goes out for delivery", "Hand the parcel to your own delivery person or to a MedMate rider. The customer can follow it, and it is handed over only against an OTP."],
        ["The customer stays yours", "The sale, the margin and the customer record are yours. Next time, they order from the chemist they already trust: you."],
      ],
    },
    features: {
      title: "What you control",
      lead: "An online store should not mean giving your shop away. These stay in your hands.",
      items: [
        ["tag", "Your prices", "You decide what you charge, online and at the counter, always within MRP."],
        ["user", "Your customers", "Every customer who orders from your store is recorded in your console, not handed to someone else."],
        ["rx-doc", "Your prescription checks", "Your pharmacist checks every prescription before an order is packed. You keep your drug licence and your responsibility."],
        ["box", "Your stock", "Only what you actually have is shown, because the store reads the same stock you bill from."],
      ],
    },
    reasons: {
      title: "Why set up before launch",
      items: [
        ["Ready on the first day", "Your catalogue, prices and staff logins are in place, so you take orders the day online selling opens instead of starting setup then."],
        ["Nothing to lose by trying", "Every plan is free for the first 3 months, with no setup charge. Use the console at your counter now and stop any time."],
        ["Your regulars keep ordering from you", "Large apps route customers to their own warehouses. Your store keeps them ordering from the shop that already knows their name."],
      ],
    },
    plan: { name: "Essential", text: "The online store is included in every plan, from Essential at ₹499 a month, with the first 3 months free. It switches on at launch at no extra cost." },
    faq: [
      ["Does the online store cost extra?", "No. It is part of every plan. You pay your plan only, and the store switches on when online selling opens in Bengaluru."],
      ["Do I need my own website or app?", "No. Your shop is listed inside the MedMate customer app under its own name. There is nothing to build, host or market yourself."],
      ["Who delivers the orders?", "You choose for each order: your own delivery staff, or a MedMate rider once rider delivery opens in your area. Every handover is confirmed with an OTP."],
      ["What documents will I need?", "Your retail drug licence, GST registration and the registered pharmacist’s details. Our checklist lists everything; keep it handy for your demo."],
      ["When does online selling open?", "With the MedMate launch in Bengaluru. We have not announced a date yet. Book a demo and we will tell you your area’s status and set you up so you are ready."],
    ],
    reading: ["sell-medicines-online-pharmacy-india", "documents-to-list-pharmacy-online", "pharmacy-software-vs-online-pharmacy-vs-delivery-apps"],
  },
  {
    slug: "hospital-pharmacy",
    label: "Hospital and ward pharmacies",
    icon: "heart",
    meta: ["Hospital pharmacy software with ward credit and indents", "Hospital and ward pharmacy software", "Hospital pharmacy software"],
    description: "Pharmacy software for pharmacies inside hospitals and nursing homes: ward indents, admissions and bed view, credit billed to the hospital, statements, ageing and settlements.",
    eyebrow: "For pharmacies · Hospital and ward",
    h1: "Run a hospital pharmacy without",
    accent: "the paper ledgers",
    intro: "A pharmacy inside a hospital or nursing home sells in two ways at once: walk-in customers at the counter, and medicines sent up to the wards on credit. The MedMate Partner console handles both in one place, so ward dues are never kept in a separate notebook.",
    problem: {
      title: "Ward credit on paper means chasing money you are already owed",
      text: "Indents come down from the wards on slips, get written into one register, billed in another and reconciled at the end of the month, if there is time. Statements go out late, nobody is sure which patient’s account is still open, and the hospital’s dues grow quietly. The work is not hard. It is just spread across too many books.",
    },
    features: {
      title: "Built for the ward and the counter together",
      lead: "Everything below is part of the Flagship plan.",
      items: [
        ["heart", "Ward indents", "Record each indent against the ward and the patient, and dispense it from the right batch so expiry and stock stay accurate."],
        ["user", "Admissions and bed view", "See who is admitted, in which ward and bed, so medicines are charged to the correct account."],
        ["wallet", "Credit billed to the hospital", "Charge ward supplies to the patient or the hospital account instead of collecting cash at the counter."],
        ["clock", "Ageing of dues", "See how long each account has been unpaid, so the oldest dues are followed up first."],
        ["share", "Statements and settlements", "Produce a statement for a patient or the hospital in a click, and record payments as they come in."],
        ["box", "Batch and expiry tracking", "Stock is tracked batch by batch for both counter and ward sales, with warnings before anything expires."],
      ],
    },
    steps: {
      title: "How a ward supply moves through the console",
      lead: "One flow, from the indent slip to the settled account.",
      items: [
        ["The indent is entered", "The ward’s request is recorded against the admission, so you know which patient it belongs to."],
        ["Medicines are dispensed", "Your staff pick the items, and the console takes them from the correct batch and reduces stock."],
        ["The account is charged", "The cost goes to the patient’s or the hospital’s credit account, not to the cash drawer."],
        ["The bill is settled", "At discharge or month-end, the statement is ready. Payments are recorded and the ageing list updates."],
      ],
    },
    reasons: {
      title: "What changes for the pharmacy",
      items: [
        ["One book instead of four", "Counter sales, ward supplies, credit and stock all sit in the same console."],
        ["Dues you can see", "The ageing list shows who owes what and for how long, without adding up registers."],
        ["Records that hold up", "GST-ready invoices and Schedule H records are kept as you go, not rebuilt at audit time."],
      ],
    },
    plan: { name: "Flagship", text: "Hospital billing and ward indents are in the Flagship plan, ₹1,799 a month, with the first 3 months free. Hospitals with more than one pharmacy can ask for a multi-branch quote." },
    faq: [
      ["Can I run the counter and the ward supplies on the same system?", "Yes. Walk-in billing and ward supplies share one stock, one set of batches and one set of reports, so nothing is counted twice."],
      ["Can I see which accounts are overdue?", "Yes. The ageing view lists every open credit account by how long it has been unpaid, so you can follow up the oldest first."],
      ["Do I need new hardware for the wards?", "No. The console runs on the laptop, tablet or phone you already have, and a basic thermal printer is enough for bills."],
      ["Which plan includes the hospital features?", "Flagship, at ₹1,799 a month after the first 3 free months. It also includes rack locations, the self-order kiosk and priority support."],
    ],
    reading: ["schedule-h-h1-x-drugs-pharmacist-guide", "reduce-expiry-losses-pharmacy", "gst-billing-for-pharmacies-guide"],
  },
  {
    slug: "multi-branch",
    label: "Multi-branch and chains",
    icon: "briefcase",
    meta: ["Pharmacy software for multi-branch chains", "Pharmacy software for multi-branch stores and chains", "Multi-branch pharmacy software", "Pharmacy chain software"],
    description: "Pharmacy software for owners with two or more shops: one dashboard for every branch, stock transfers, branch-wise logins and prices, and combined reports. Custom quote.",
    eyebrow: "For pharmacies · Multi-branch",
    h1: "Every branch you own,",
    accent: "on one screen",
    intro: "Once you have a second or third shop, the hard part is no longer billing. It is knowing what is happening in each branch without driving between them. The MedMate Partner console gives multi-branch owners one view of all their shops, with each branch still run by its own staff.",
    problem: {
      title: "Three shops, three registers and no single answer",
      text: "One branch is out of a fast-moving antibiotic while another has a full box sitting near its expiry date. Sales figures arrive by phone at night. Prices drift apart between shops, and nobody can say which branch actually makes money. Each shop is fine on its own; the owner just cannot see them together.",
    },
    features: {
      title: "What a multi-branch setup includes",
      lead: "Built on the same console your counters use, with a layer on top for the owner.",
      items: [
        ["percent", "One dashboard for all branches", "Today’s sales and stock alerts for every shop side by side, or one branch at a time."],
        ["refill", "Stock transfers between shops", "Move stock from a branch that has too much to one that is running short, with both stock counts updated."],
        ["id", "Branch-wise logins and roles", "Staff log in to their own branch and see only what their role allows. You see everything."],
        ["tag", "Branch-wise pricing", "Set prices for each branch where you need to, always within MRP."],
        ["share", "Combined reports", "Sales, profit and GST figures for the whole business, or broken down by branch, ready for your accountant."],
        ["check", "Priority onboarding", "We set up branches one after another, move each shop’s existing data and train every team."],
      ],
    },
    reasons: {
      title: "Questions it answers every morning",
      items: [
        ["Which branch is about to run out?", "Low-stock and expiry warnings for every shop in one list, so a transfer can fix it before a customer is turned away."],
        ["Which shop is doing well?", "Sales and profit by branch, on the same day, not at the end of the month."],
        ["Are the prices consistent?", "Branch prices in one place, so differences are a decision, not an accident."],
      ],
    },
    plan: { name: "Multi-branch", text: "Pharmacies with two or more branches get a custom quote, priced to the number of shops. Every branch still gets the first 3 months free." },
    faq: [
      ["How is a multi-branch plan priced?", "It is quoted for your business, based on the number of branches and the modules you need. Book a demo and ask for a multi-branch quote."],
      ["Can each branch keep its own staff logins?", "Yes. Logins are set per branch, and each role sees only what it needs. The owner sees all branches."],
      ["Can I move stock between branches?", "Yes. A stock transfer reduces stock in one branch and adds it to the other, so both stay accurate."],
      ["Do my branches need the same hardware?", "No. Each shop uses the laptop, tablet or phone it already has."],
    ],
    reading: ["choose-pharmacy-billing-software-india", "reduce-expiry-losses-pharmacy", "gst-on-medicines-2025-cut-pharmacy-guide"],
  },
  {
    slug: "independent-chemist",
    label: "Single-counter chemists",
    icon: "home",
    meta: ["Billing software for a single-counter medical shop", "Medical shop billing software for small chemists", "Small pharmacy billing software"],
    description: "Simple billing and stock software for a one-counter medical shop: fast GST bills, expiry warnings, credit khata for regulars and customer records. From ₹499 a month, 3 months free.",
    eyebrow: "For pharmacies · Single counter",
    h1: "Billing and stock for a shop with",
    accent: "one busy counter",
    intro: "Most medical shops in India are run by one or two people behind a single counter. You do not need an enterprise system. You need bills that take seconds, a warning before stock expires, and a record of who owes you what. That is where the MedMate Partner console starts.",
    problem: {
      title: "A paper register cannot warn you before a box expires",
      text: "When you are billing, answering the phone and checking a prescription at the same time, expiry dates slip by. A few strips written off every month do not look like much, but on a chemist’s margin they add up. Credit for regulars lives in a notebook, and finding last month’s bill for a customer means turning pages.",
    },
    features: {
      title: "What you get on day one",
      lead: "The essentials, without extra modules to learn.",
      items: [
        ["card", "Quick GST bills", "Bill in seconds with the tax worked out for you. Sell loose tablets from a strip and send the invoice on WhatsApp."],
        ["bell", "Expiry and low-stock warnings", "See what expires soon and what is running short before it becomes a loss or a lost sale."],
        ["wallet", "Credit khata for regulars", "Keep running accounts for the families who pay at the end of the month, with a clear balance for each."],
        ["user", "Customers and prescriptions", "Find a regular’s past bills and prescriptions in seconds when they come back for the same medicine."],
        ["bag", "Purchase entry", "Enter a distributor’s bill once and your stock goes up on its own."],
        ["percent", "A simple daily view", "Today’s sales and what needs your attention, on your phone even when you are away from the shop."],
      ],
    },
    steps: {
      title: "A day at the counter",
      lead: "How the console fits into a normal working day.",
      items: [
        ["Open the shop", "Check the morning list: what expires this month, what is low and whose credit is due."],
        ["Bill through the day", "Scan or search, bill, and hand over the invoice. Stock updates as you sell."],
        ["Take in a delivery", "Enter the distributor’s bill. New batches go into stock with their expiry dates."],
        ["Close the day", "See the day’s sales and cash, and send the figures to your accountant when needed."],
      ],
    },
    plan: { name: "Essential or Care", text: "Essential at ₹499 a month covers billing, stock and purchases. Care at ₹799 adds credit khata, customer and prescription records and WhatsApp reminders. Both are free for the first 3 months." },
    faq: [
      ["I have never used billing software. Is it hard to learn?", "Most staff are comfortable after a day. We set it up for you, move your existing stock in and train you over WhatsApp or at the shop."],
      ["Do I need a computer?", "No. A laptop, tablet or phone you already own is enough. A basic thermal printer is all you need for printed bills."],
      ["Which plan should a small shop start with?", "Essential at ₹499 a month if you mainly need billing and stock. Choose Care at ₹799 if you give credit to regulars or want refill reminders."],
      ["Can I stop if it does not suit me?", "Yes. There is no setup charge and no contract, and your data stays yours to download."],
    ],
    reading: ["choose-pharmacy-billing-software-india", "reduce-expiry-losses-pharmacy", "gst-billing-for-pharmacies-guide"],
  },
  {
    slug: "refill-reminders",
    label: "Refill reminders and chronic care",
    icon: "refill",
    meta: ["Refill reminders and patient records for pharmacies", "Pharmacy refill reminder software", "Chronic-care pharmacy software"],
    description: "Keep chronic-care patients coming back to your pharmacy: refill reminders on WhatsApp, patient and prescription history, reorder from past bills and follow-ups.",
    eyebrow: "For pharmacies · Chronic care",
    h1: "Refill reminders that bring",
    accent: "regulars back",
    intro: "Patients with diabetes, blood pressure, thyroid or heart conditions buy the same medicines every month. They are a pharmacy’s steadiest customers, until one month they forget, run out, and buy from whichever shop is closest. The MedMate Partner console helps you remind them first.",
    problem: {
      title: "A regular who runs out is a regular you can lose",
      text: "Nobody plans to switch chemists. It happens on the morning the strip is empty and your shop is not on the way. You already know which customers are on long-term medicines; what you do not have is a way to remember, for every one of them, when the next strip is due.",
    },
    features: {
      title: "Tools for long-term patients",
      lead: "Records and reminders that work quietly in the background.",
      items: [
        ["bell", "Refill reminders", "Set a refill date for each long-term patient, and the console reminds them on WhatsApp before their medicine runs out."],
        ["user", "Patient history", "Every bill and prescription for a patient in one place, so repeat orders are quick and correct."],
        ["refill", "Reorder from a past bill", "Repeat last month’s order in one tap, then adjust it if the doctor has changed anything."],
        ["rx-doc", "Prescriptions on file", "Keep the prescription with the patient’s record, so your pharmacist can check validity on a refill."],
        ["chat", "Follow-ups", "A short list each day of patients whose refill is due, so your staff can call the ones who have not come in."],
        ["star", "Loyalty", "Simple offers for patients who keep coming back, set by you."],
      ],
    },
    reasons: {
      title: "Why it matters for patients too",
      items: [
        ["Fewer missed doses", "Medicines for long-term conditions work only when taken every day. A reminder before the strip runs out helps patients stay on track."],
        ["A chemist who knows them", "Their history is on file, so questions about a changed dose or a new brand are answered quickly."],
        ["Less running around", "Once online selling opens, the same patients can reorder from your shop without leaving home."],
      ],
    },
    plan: { name: "Care", text: "Customer and prescription records, credit khata and WhatsApp reminders come with Care at ₹799 a month. Growth at ₹1,299 adds CRM reports. Both are free for the first 3 months." },
    faq: [
      ["How is the refill date decided?", "You set it for each patient from the quantity sold and the dose. Change it whenever the doctor changes the prescription."],
      ["How are reminders sent?", "On WhatsApp, in your shop’s name, so the patient knows the reminder comes from their own chemist."],
      ["Do patients have to agree to reminders?", "Yes. Send reminders only to patients who have agreed to hear from you, and stop as soon as anyone asks. As the sender, that is your shop’s responsibility."],
      ["Which plan has refill reminders?", "Care, at ₹799 a month after the first 3 free months, and every plan above it."],
    ],
    reading: ["never-run-out-of-diabetes-medicines", "blood-pressure-medicines-why-not-skip", "reduce-expiry-losses-pharmacy"],
  },
];

export const partnerPageBySlug = (slug: string) => PARTNER_PAGES.find((p) => p.slug === slug);
