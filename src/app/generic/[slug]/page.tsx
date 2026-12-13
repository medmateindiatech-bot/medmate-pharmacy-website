import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, Container, Faq, GetAppLink, Heading, Icon, JsonLd } from "@/components/ui";
import { GENERICS, categoryOf, details, genericBySlug, genericHref, ingredientsOf, inr, packUnits, productHref, type Generic, type Product } from "@/lib/catalogue";
import { SITE_URL, pageMeta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return GENERICS.map((g) => ({ slug: g.slug }));
}

/** When these pages were written (shown on the page and as dateModified). */
const UPDATED = { iso: "2026-12-13", label: "13 December 2026" };
/** Date the MRPs were taken from the product listing, as on the medicine pages. */
const MRP_DATE = "4 October 2026";
const OFFICIAL_SOURCES: [string, string][] = [
  ["CDSCO: approved drugs and safety alerts", "https://cdsco.gov.in/"],
  ["NPPA: ceiling prices and the Drugs (Prices Control) Order", "https://nppa.gov.in/en"],
  ["Pharmacovigilance Programme of India: report a side effect", "https://ipc.gov.in/PvPI/pv_home.html"],
];

const mrpOf = (p: Product) => {
  const d = details(p.id);
  return d?.mrp ? Math.round(d.mrp * 100) / 100 : p.mrp;
};
type Row = { p: Product; mrp: number; per?: { price: number; unit: string } };
const rowsFor = (list: Product[]): Row[] =>
  list
    .map((p) => {
      const mrp = mrpOf(p);
      const u = packUnits(p);
      return { p, mrp, per: u ? { price: Math.round((mrp / u.n) * 100) / 100, unit: u.unit } : undefined };
    })
    // Same composition and strength together; within it, the lowest MRP per tablet (or per pack) first.
    .sort((a, b) => a.p.comp.localeCompare(b.p.comp) || (a.per?.price ?? a.mrp) - (b.per?.price ?? b.mrp));

function split(g: Generic) {
  const single = g.products.filter((p) => ingredientsOf(p).length === 1);
  const combos = g.products.filter((p) => ingredientsOf(p).length > 1);
  return { single, combos };
}

export async function generateMetadata({ params }: Props) {
  const g = genericBySlug((await params).slug);
  if (!g) return {};
  return pageMeta({
    title: [`${g.name}: brands, prices, uses and side effects`, `${g.name}: brands, prices and uses`, `${g.name} brands and prices`, g.name],
    description: `${g.products.length} brands and combinations of ${g.name.toLowerCase()} (${g.cls.toLowerCase()}) compared by strength and MRP, with uses, side effects and safety advice. From MedMate, Bengaluru.`,
    path: genericHref(g),
  });
}

function PriceTable({ rows, caption }: { rows: Row[]; caption: string }) {
  return (
    <>
    {/* Phones: one card per product, so the price is never scrolled out of view. */}
    <ul className="flex flex-col divide-y divide-line rounded-2xl border border-line sm:hidden" aria-label={caption}>
      {rows.map(({ p, mrp, per }) => (
        <li key={p.id} className="flex items-start justify-between gap-4 p-4">
          <div className="min-w-0">
            <Link href={productHref(p)} className="font-semibold leading-6 text-ink hover:text-green-700">{p.name}</Link>
            <p className="text-[14px] leading-5 text-ink-2">{p.comp}</p>
            <p className="mt-0.5 text-[13px] leading-5 text-muted">{details(p.id)?.pack ?? p.form}{p.rx ? " · Rx" : ""}</p>
          </div>
          <div className="shrink-0 text-right">
            <p className="font-bold text-forest">{inr(mrp)}</p>
            {per && <p className="text-[13px] text-muted">{inr(per.price)} / {per.unit}</p>}
          </div>
        </li>
      ))}
    </ul>
    <div className="hidden overflow-x-auto rounded-2xl border border-line sm:block">
      <table className="w-full min-w-[640px] text-left text-[15px] leading-6">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-surface-2 text-[13px] uppercase tracking-wide text-muted">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Product</th>
            <th scope="col" className="px-4 py-3 font-semibold">Composition and strength</th>
            <th scope="col" className="px-4 py-3 font-semibold">Form</th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">MRP</th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">MRP per unit</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map(({ p, mrp, per }) => (
            <tr key={p.id} className="align-top">
              <td className="px-4 py-3">
                <Link href={productHref(p)} className="font-semibold text-ink hover:text-green-700">{p.name}</Link>
                <span className="block text-[13px] text-muted">{p.brand}{p.rx ? " · Rx" : ""}</span>
              </td>
              <td className="px-4 py-3 text-ink-2">{p.comp}</td>
              <td className="px-4 py-3 text-ink-2">{details(p.id)?.pack ?? p.form ?? ""}</td>
              <td className="px-4 py-3 text-right font-semibold text-forest">{inr(mrp)}</td>
              <td className="px-4 py-3 text-right text-ink-2">{per ? `${inr(per.price)} / ${per.unit}` : "–"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}

export default async function GenericPage({ params }: Props) {
  const g = genericBySlug((await params).slug);
  if (!g) notFound();
  const { single, combos } = split(g);
  const prices = g.products.map(mrpOf);
  const rx = g.products.filter((p) => p.rx).length;
  const cats = [...new Map(g.products.map((p) => [categoryOf(p).id, categoryOf(p)])).values()];
  const related = GENERICS.filter((x) => x.key !== g.key && x.products.some((p) => g.products.includes(p) || cats.some((c) => c.id === p.cat))).slice(0, 10);
  const lname = g.name.toLowerCase();
  const faqs: [string, string][] = [
    [`Are all brands of ${lname} the same?`, `Brands with the same active ingredient, strength and form contain the same medicine, and each must meet the same quality standards to be approved for sale in India. They can differ in price, inactive ingredients, tablet type (such as SR or DT) and pack size. Ask your doctor or pharmacist before switching brands, and never change the strength or form on your own.`],
    [`Why do ${lname} brands have different prices?`, `Each company sets its own MRP, within the government’s price limits for medicines under price control. The MRP per tablet in the tables above makes packs of different sizes easier to compare. No pharmacy may charge more than the MRP printed on the pack.`],
    ...g.faq,
    rx === g.products.length
      ? [`Do I need a prescription for ${lname}?`, `Yes. Every ${lname} product listed here is prescription-only. It is dispensed only against a valid prescription from a registered doctor, after a pharmacist checks it.`]
      : rx > 0
        ? [`Do I need a prescription for ${lname}?`, `${rx} of the ${g.products.length} products listed here are prescription-only and are marked Rx. Those are dispensed only against a valid prescription, checked by a pharmacist. Ask your pharmacist about the others.`]
        : [`Do I need a prescription for ${lname}?`, `The products listed here are not marked prescription-only, but ask your pharmacist or doctor whether ${lname} suits you, especially for children, in pregnancy or if you take other medicines.`],
  ] as [string, string][];

  return (
    <main>
      <section className="border-b border-line bg-mint-50">
        <Container className="flex flex-col gap-5 py-8 sm:gap-6 sm:py-12">
          <Breadcrumbs base={SITE_URL} items={[["Home", "/"], ["Medicines", "/medicines"], ["Generic names", "/generic"], [g.name, genericHref(g)]]} />
          <Heading as="h1" title={`${g.name}:`} accent="brands and prices" lead={`${g.cls}. ${g.products.length} products that contain ${lname} are listed below, from ${inr(Math.min(...prices))} to ${inr(Math.max(...prices))} MRP.${g.aka ? ` Also written as ${g.aka}.` : ""}`} />
        </Container>
      </section>

      <Container className="flex flex-col gap-10 py-8 sm:gap-14 sm:py-12">
        <section aria-labelledby="about" className="flex flex-col gap-6">
          <div className="flex max-w-3xl flex-col gap-3">
            <h2 id="about" className="d-h2">What is <span className="text-green">{lname}</span>?</h2>
            <p className="text-[17px] leading-7 text-ink-2">{g.intro}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-line p-5">
              <h3 className="font-semibold text-ink">What it is used for</h3>
              <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 leading-6 text-ink-2">{g.uses.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="rounded-2xl bg-surface-2 p-5">
              <h3 className="font-semibold text-ink">Common side effects</h3>
              <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 leading-6 text-ink-2">{g.side.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="rounded-2xl bg-mint-50 p-5">
              <h3 className="font-semibold text-ink">Using it safely</h3>
              <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 leading-6 text-ink-2">{g.cautions.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </section>

        {single.length > 0 && (
          <section aria-labelledby="brands" className="flex flex-col gap-4">
            {single.length > 1 ? (
              <>
                <h2 id="brands" className="d-h2">{g.name} brands <span className="text-green">compared</span></h2>
                <p className="max-w-3xl text-ink-2">Products with {lname} as the only active ingredient, grouped by strength. Compare the MRP per tablet within the same strength and form.</p>
              </>
            ) : (
              <>
                <h2 id="brands" className="d-h2">Plain <span className="text-green">{lname}</span></h2>
                <p className="max-w-3xl text-ink-2">The product we list with {lname} as the only active ingredient.</p>
              </>
            )}
            <PriceTable rows={rowsFor(single)} caption={`${g.name} brands, strengths and MRP`} />
          </section>
        )}

        {combos.length > 0 && (
          <section aria-labelledby="combos" className="flex flex-col gap-4">
            <h2 id="combos" className="d-h2">Combinations <span className="text-green">with {lname}</span></h2>
            <p className="max-w-3xl text-ink-2">These contain {lname} together with other medicines. A combination is not a substitute for plain {lname}, or for a different combination, unless your doctor says so.</p>
            <PriceTable rows={rowsFor(combos)} caption={`Combination medicines that contain ${lname}`} />
          </section>
        )}

        <p className="d-caption -mt-6 text-muted sm:-mt-10">MRPs (incl. of all taxes) as listed on {MRP_DATE}. Always check the MRP printed on the pack. MRP per unit is worked out from the pack size where it is known.</p>

        <section className="brand-zone flex flex-col items-start justify-between gap-5 rounded-3xl p-5 text-white sm:gap-6 sm:rounded-[28px] sm:p-8 md:flex-row md:items-center">
          <div className="flex flex-col gap-2">
            <h2 className="d-h3">MedMate is launching soon in Bengaluru</h2>
            <p className="text-mint-200">Prices differ from shop to shop. When we launch, the app will show every nearby pharmacy’s total before you pay.</p>
          </div>
          <GetAppLink from={`generic-band-${g.slug}`} variant="gold" className="shrink-0">Join the waitlist<Icon name="chev-r" size={18} /></GetAppLink>
        </section>

        <section className="grid gap-5 lg:grid-cols-[1fr_1.6fr] lg:gap-10">
          <h2 className="d-h2">{g.name}: <span className="text-green">questions</span></h2>
          <Faq items={faqs} />
        </section>

        <section aria-labelledby="page-sources" className="flex max-w-3xl flex-col gap-3 text-[14px] leading-6 text-ink-2">
          <h2 id="page-sources" className="d-caption font-semibold text-ink">Sources for this page</h2>
          <p>Written in plain language by the MedMate team from these public medicine references. Product, pack and price details come from the product listings. Page updated <time dateTime={UPDATED.iso}>{UPDATED.label}</time>.</p>
          <ul className="flex list-disc flex-col gap-1 pl-5">
            {[...g.sources, ...OFFICIAL_SOURCES].map(([label, href]) => <li key={href}><a href={href} rel="noopener" className="text-green-700 underline underline-offset-2">{label}</a></li>)}
          </ul>
          <p className="flex items-start gap-3 rounded-2xl bg-surface-2 p-4 text-muted"><Icon name="info" size={18} className="mt-0.5 shrink-0 text-green-700" />This is general information, not medical advice. Do not start, stop or switch a medicine without talking to your doctor or pharmacist.</p>
        </section>

        <section aria-labelledby="more" className="flex flex-col gap-4">
          <h2 id="more" className="d-h3">Related generic names</h2>
          <div className="pill-list flex flex-wrap gap-2">
            {related.map((x) => <Link key={x.key} href={genericHref(x)} className="rounded-full border border-line px-4 py-2 font-medium text-ink-2 hover:border-green hover:text-green">{x.name}</Link>)}
            {cats.map((c) => <Link key={c.id} href={`/medicines/${c.slug}`} className="rounded-full bg-mint-100 px-4 py-2 font-semibold text-green-700">{c.name}</Link>)}
            <Link href="/generic" className="rounded-full bg-mint-100 px-4 py-2 font-semibold text-green-700">All generic names</Link>
          </div>
        </section>
      </Container>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        name: `${g.name}: brands and prices`,
        url: SITE_URL + genericHref(g),
        dateModified: UPDATED.iso,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@type": "Drug", name: g.name, nonProprietaryName: g.name, ...(g.aka ? { alternateName: g.aka } : {}), drugClass: { "@type": "DrugClass", name: g.cls } },
        citation: [...g.sources, ...OFFICIAL_SOURCES].map(([name, url]) => ({ "@type": "CreativeWork", name, url })),
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: g.products.length,
          itemListElement: g.products.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: SITE_URL + productHref(p), name: p.name })),
        },
      }} />
    </main>
  );
}
