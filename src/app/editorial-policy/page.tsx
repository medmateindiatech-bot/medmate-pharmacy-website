import { LegalPage } from "@/components/legal";
import { COMPANY, SUPPORT, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: ["How we write and check our health content", "Editorial and medical review policy"],
  description: "How MedMate writes its medicine guides: official sources, a medical advisor, dated reviews and corrections, and licensed partner pharmacies that fill every order.",
  path: "/editorial-policy",
});

const SECTIONS: { h: string; p?: string[]; ul?: string[] }[] = [
  { h: "Why this page exists", p: [`Health information can change what people do with their medicines, so we hold it to a higher standard than the rest of the website. This page explains who writes MedMate’s guides and medicine pages, where the facts come from, how they are checked and how to tell us when something is wrong. The website is run by ${COMPANY} (“MedMate”).`] },
  { h: "Who writes the guides", p: ["Guides are written by the MedMate team for people in India buying medicines for themselves or their families. We write in plain language, answer the question first and keep each guide to what a patient or caregiver needs to know before talking to their doctor or pharmacist."] },
  { h: "Where the facts come from", p: ["Every guide lists its sources at the end. We use, in this order:"], ul: [
    "Government and regulatory sources, such as the Central Drugs Standard Control Organisation (CDSCO), the National List of Essential Medicines, the Pradhan Mantri Bhartiya Janaushadhi Pariyojana, the Press Information Bureau and the National Health Portal.",
    "The manufacturer’s label and prescribing information for the medicine.",
    "Established clinical references and professional bodies, where a government source does not cover the question.",
  ] },
  { h: "How guides are checked", p: [
    "Every guide is checked by the MedMate team against the sources it lists before it is published, and shows the date it was last updated.",
    "When a guide has been medically reviewed, it shows “Medically reviewed by”, with the reviewer’s name and the date of the review, at the top of the page.",
  ] },
  { h: "Keeping guides up to date", p: ["Each guide shows the date it was last updated. We revisit guides when prices, rules or official advice change."] },
  { h: "Corrections", p: [`If you find a mistake, email ${SUPPORT.email} with the page link and what is wrong. We check every report, correct confirmed errors and change the updated date.`] },
  { h: "Medicines are dispensed only by licensed pharmacies", p: [
    "MedMate is a technology platform, not a pharmacy. When the service launches, every order will be filled by a partner pharmacy that holds its own valid retail drug licence under the Drugs and Cosmetics Act, 1940 and the Drugs Rules, 1945.",
    "We check each pharmacy’s drug licence before it is listed, and a registered pharmacist at the pharmacy checks every prescription before prescription medicines are packed. You can read what pharmacies need to join in our [documents checklist](/blog/documents-to-list-pharmacy-online).",
  ] },
  { h: "Brand names", p: ["Medicine and brand names appear only to identify products. Other companies are described by the type of service they offer rather than by name."] },
  { h: "Not medical advice", p: ["Our guides are general information to help you talk to your doctor or pharmacist. They are not a diagnosis or a prescription. Do not start, stop or change a medicine without advice from your doctor. In an emergency, call 112, or 108 for an ambulance in Karnataka."] },
];

export default function EditorialPolicy() {
  return <LegalPage title="How we write and check our health content" path="/editorial-policy" updated="9 December 2026" sections={SECTIONS} />;
}
