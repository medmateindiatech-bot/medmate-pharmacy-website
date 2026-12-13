import Link from "next/link";
import { Breadcrumbs, Container, GetAppLink, Heading, Icon, JsonLd } from "@/components/ui";
import { GENERICS, genericHref } from "@/lib/catalogue";
import { SITE_URL, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: ["Medicines by generic name (salt): brands and prices", "Medicines by generic name: brands and prices"],
  description: `${GENERICS.length} generic medicine names, such as paracetamol, metformin and amoxicillin, with every brand and combination we list compared by strength and MRP. From MedMate, Bengaluru.`,
  path: "/generic",
});

export default function GenericIndex() {
  return (
    <main>
      <section className="border-b border-line bg-mint-50">
        <Container className="flex flex-col gap-5 py-8 sm:gap-6 sm:py-12">
          <Breadcrumbs base={SITE_URL} items={[["Home", "/"], ["Medicines", "/medicines"], ["Generic names", "/generic"]]} />
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Heading as="h1" title="Medicines by" accent="generic name" lead="The generic name (or salt) is the medicine inside the pack. Pick one to compare every brand and combination we list by strength and MRP, with plain-language notes on uses and safety." />
            <GetAppLink from="generic-index">Join the waitlist<Icon name="chev-r" size={18} /></GetAppLink>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GENERICS.map((g) => (
            <li key={g.key}>
              <Link href={genericHref(g)} className="lift group flex h-full flex-col gap-1 rounded-2xl border border-line p-5">
                <span className="font-semibold leading-6 group-hover:text-green-700">{g.name}</span>
                <span className="d-caption text-muted">{g.cls} · {g.products.length} products</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Medicines by generic name",
        url: `${SITE_URL}/generic`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@type": "ItemList", numberOfItems: GENERICS.length, itemListElement: GENERICS.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: SITE_URL + genericHref(g), name: g.name })) },
      }} />
    </main>
  );
}
