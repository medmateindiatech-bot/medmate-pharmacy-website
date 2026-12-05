// FAQs for the search landing pages, shared by each page and by /llms-full.txt (answers for AI assistants).

export const HOME_DELIVERY_FAQS: [string, string][] = [
        ["Does MedMate deliver medicines at home in Bengaluru yet?", "Not yet. MedMate is launching soon in Bengaluru. Join the waitlist with your pincode and we will message you when pharmacies near you go live."],
        ["Who delivers the medicines?", "Your order is packed by a licensed pharmacy near you and brought to your door by a MedMate rider or the pharmacy’s own staff, with live tracking and an OTP when you receive it."],
        ["Can I get prescription medicines delivered at home?", "Yes, against a valid prescription. Upload a clear photo; a registered pharmacist checks it before the medicines are dispensed. Without a valid prescription, prescription medicines are not supplied."],
        ["How much does medicine home delivery cost?", "Each pharmacy sets its medicine prices, which can be below MRP but never above it. The app shows the price and any delivery charge for your order before you pay."],
        ["How fast is delivery?", "Orders come from pharmacies a short distance from you, so most should reach you quickly. The app will show each pharmacy’s delivery time before you order."],
        ["Can I get medicines delivered late at night?", "That depends on which pharmacies near you are open. MedMate will show the pharmacies open now and how long each will take. Until then, see our guide to getting medicine late at night in Bengaluru, and for chest pain, trouble breathing or other emergencies call 112."],
        ["How do I pay?", "You will be able to pay by UPI, card or cash on delivery."],
      ];

export const PRICE_FAQS: [string, string][] = [
        ["How can I compare medicine prices across pharmacies in Bengaluru?", "Ask each chemist for their price on the same pack, or, when MedMate launches, add your medicines once and see every nearby licensed pharmacy’s total, with delivery time and charge, side by side before you pay."],
        ["Can a pharmacy charge more than MRP?", "No. MRP is the maximum retail price including all taxes. Charging more is not allowed; any pharmacy may charge less."],
        ["Why does the same medicine cost different amounts at different chemists?", "Pharmacies set their own discounts below MRP, depending on what they paid their distributor and how much they sell."],
        ["Are cheaper same-salt medicines as good?", "Medicines with the same active ingredient, strength and form are meant to work the same way. A pharmacist can offer one only with your consent; ask your doctor if you are unsure."],
        ["Does MedMate charge extra on top of the pharmacy’s price?", "The app shows the pharmacy’s price and any delivery charge for your order before you pay, so you see the full amount up front."],
      ];

export const APP_FAQS: [string, string][] = [
        ["What is the best medicine delivery app in Bengaluru?", "It depends on what matters to you. MedMate, launching soon, is built for Bengaluru: it orders from licensed pharmacies near you, shows each one’s price before you pay, and tracks the rider to your door. Whichever app you use, check that it supplies from licensed pharmacies and gives you a proper bill."],
        ["Is the MedMate app available yet?", "Not yet. MedMate is launching soon in Bengaluru on Android and iPhone. Join the waitlist and we will message you when it is live in your area."],
        ["How is MedMate different from other medicine apps?", "Your order is filled by a licensed neighbourhood pharmacy close to you rather than a distant warehouse, and you can compare what nearby pharmacies charge before you choose one."],
        ["Can I order prescription medicines on the app?", "Yes, against a valid prescription. Upload a clear photo; a registered pharmacist checks it before the medicines are dispensed."],
        ["How will I pay?", "You will be able to pay by UPI, card or cash on delivery."],
        ["I own a pharmacy. Can I join?", "Yes. Pharmacies can use the MedMate Partner console for billing and inventory today and go live on the app when it launches. See the page for pharmacies."],
      ];

export const NEAR_ME_FAQS: [string, string][] = [
  ["How do I find a pharmacy near me in Bengaluru?", "Type your pincode on this page to see your area and its localities. When MedMate launches, the app will show the licensed pharmacies near you that have your medicines, with each one’s price and delivery time."],
  ["How do I find a medical store open now near me?", "Opening hours differ from shop to shop, so check the shop's listed hours or call before you go. Many large hospitals run a pharmacy round the clock. When MedMate launches, the app will show which nearby pharmacies are open now. For an emergency, call 112."],
  ["Is there a 24 hour medical shop near me in Bengaluru?", "Some chemists stay open all night, often on main roads or near hospitals, and many large hospitals run a pharmacy round the clock. Call ahead to check, and save the nearest one's number in your phone."],
  ["Where can I buy medicine at night in Bengaluru?", "Try a large hospital's pharmacy or a 24-hour medical shop, and call first. For chest pain, trouble breathing or other emergencies, call 112 or 108 instead."],
  ["How can I tell if a chemist is licensed?", "A licensed retail pharmacy displays its drug licence, has a registered pharmacist, and gives a bill with the batch number and expiry date. If in doubt, contact the Karnataka State Drugs Control Department."],
  ["Will a pharmacy near me deliver?", "Many neighbourhood chemists deliver to regular customers. MedMate is launching soon to bring delivery from nearby licensed pharmacies to the whole of Bengaluru, with live tracking."],
  ["Do pharmacies near me charge the same price?", "No. MRP is the most anyone can charge, and each pharmacy decides its own discount below it, so prices can differ between chemists a few streets apart."],
];

export const LANDING_PAGES = [
  { path: "/medicine-home-delivery", title: "Medicine home delivery in Bengaluru", faqs: HOME_DELIVERY_FAQS },
  { path: "/compare-medicine-prices", title: "Compare medicine prices across pharmacies", faqs: PRICE_FAQS },
  { path: "/medicine-delivery-app", title: "The MedMate medicine delivery app", faqs: APP_FAQS },
  { path: "/pharmacy-near-me", title: "Pharmacy near me in Bengaluru", faqs: NEAR_ME_FAQS },
];
