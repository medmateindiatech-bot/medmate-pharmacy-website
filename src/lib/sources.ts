// Official sources behind the rules and facts on the main pages (Veritas GEO check, 22 Dec 2026: assistants
// quote pages that cite an authority). Government sites only; every link checked on 22 Dec 2026.
export type Source = [label: string, url: string];

export const SRC = {
  gst: ["Goods and Services Tax portal", "https://www.gst.gov.in"],
  cbic: ["CBIC: GST Acts, rules and notifications", "https://cbic-gst.gov.in"],
  gstMedicines: ["PIB: GST rate changes on medicines (September 2025)", "https://pib.gov.in/PressReleasePage.aspx?PRID=2163785"],
  dca: ["CDSCO: Drugs and Cosmetics Act, 1940 and Rules", "https://cdsco.gov.in/opencms/opencms/en/Acts-and-rules/Drugs-and-Cosmetics-Act/"],
  cdsco: ["Central Drugs Standard Control Organisation (CDSCO)", "https://cdsco.gov.in"],
  nppa: ["National Pharmaceutical Pricing Authority (NPPA)", "https://www.nppa.gov.in/en"],
  janAushadhi: ["Pradhan Mantri Bhartiya Janaushadhi Pariyojana", "https://janaushadhi.gov.in"],
  pci: ["Pharmacy Council of India", "https://www.pci.nic.in"],
  telemedicine: ["MoHFW: Telemedicine Practice Guidelines, 2020", "https://www.mohfw.gov.in/pdf/Telemedicine.pdf"],
  nmc: ["National Medical Commission", "https://www.nmc.org.in"],
  abdm: ["Ayushman Bharat Digital Mission (ABDM)", "https://abdm.gov.in"],
  dpdp: ["MeitY: Digital Personal Data Protection framework", "https://www.meity.gov.in/data-protection-framework"],
  erss: ["112 India: Emergency Response Support System", "https://112.gov.in"],
} satisfies Record<string, Source>;

/** Date the main pages' text was last changed (shown as "Page updated" and used as dateModified). */
export const PAGES_UPDATED = "2026-12-23";
