import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, Container, Faq, Heading, Icon, JsonLd } from "@/components/ui";
import { POSTS } from "@/lib/blog";
import { PARTNER_PAGES, partnerPageBySlug } from "@/lib/partner-pages";
import { SITE_URL, pageMeta } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return PARTNER_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = partnerPageBySlug((await params).slug);
  if (!p) return {};
  return pageMeta({ title: p.meta, description: p.description, path: `/pharmacy-partner/${p.slug}` });
}

export default async function PartnerSubPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = partnerPageBySlug((await params).slug);
  if (!p) notFound();
  const path = `/pharmacy-partner/${p.slug}`;
  const reading = p.reading.map((s) => POSTS.find((x) => x.slug === s)).filter((x) => !!x);
  const others = PARTNER_PAGES.filter((x) => x.slug !== p.slug);
  return (
    <main>
      {/* Hero */}
      <section className="brand-zone relative overflow-hidden text-white">
        <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative flex flex-col gap-6 pb-12 pt-8 sm:pb-16 lg:pb-20">
          <div className="[&_a]:text-mint-200 [&_a:hover]:text-white [&_span[aria-current]]:text-white"><Breadcrumbs base={SITE_URL} items={[["Home", "/"], ["For pharmacies", "/pharmacy-partner"], [p.label, path]]} /></div>
          <div className="flex max-w-[820px] flex-col gap-5">
            <p className="d-eyebrow flex items-center gap-2 text-gold"><span className="h-px w-6 bg-gold" />{p.eyebrow}</p>
            <h1 className="d-hero">{p.h1} <span className="text-gold">{p.accent}</span></h1>
            <p className="d-lead text-mint-200">{p.intro}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/pharmacy-partner#register" className="press d-btn inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gold px-5 text-forest hover:bg-gold-200 max-sm:w-full">Book a free demo<Icon name="chev-r" size={18} /></Link>
              <Link href="/pharmacy-partner#pricing" className="press d-btn inline-flex h-12 items-center justify-center rounded-xl px-5 text-white ring-[1.5px] ring-white/40 hover:bg-white/10 max-sm:w-full">See plans and prices</Link>
            </div>
          </div>
        </Container>
      </section>

      <Container className="flex flex-col gap-16 py-14 lg:gap-24 lg:py-20">
        {/* The problem */}
        <section className="grid gap-4 rounded-3xl bg-surface-2 p-5 ring-1 ring-line sm:p-8 lg:grid-cols-[1fr_1.4fr] lg:gap-10">
          <h2 className="d-h2">{p.problem.title}</h2>
          <p className="d-lead text-ink-2">{p.problem.text}</p>
        </section>

        {/* Today and at launch */}
        {p.status && (
          <section className="flex flex-col gap-8">
            <Heading center eyebrow="Where things stand" title="What works today, and what arrives" accent="at launch" lead="Nothing hidden: the console is in use now, and online selling switches on when MedMate opens in Bengaluru." />
            <div className="grid gap-4 md:grid-cols-2">
              {([["Live today", p.status.today, true], ["At launch", p.status.launch, false]] as const).map(([tag, rows, live]) => (
                <div key={tag} className={`flex flex-col gap-4 rounded-3xl p-5 sm:p-6 ${live ? "bg-mint-50 ring-1 ring-mint-200" : "border border-line"}`}>
                  <p className={`d-tag w-fit rounded-md px-2 py-0.5 ${live ? "bg-mint-100 text-green-700" : "bg-gold-50 text-gold-ink ring-1 ring-gold-100"}`}>{tag}</p>
                  <ul className="flex flex-col gap-3">
                    {rows.map(([t, s]) => (
                      <li key={t} className="flex gap-3"><Icon name={live ? "check" : "clock"} size={18} className={`mt-1 ${live ? "text-green" : "text-gold-ink"}`} /><span><span className="font-semibold text-ink">{t}.</span> <span className="text-ink-2">{s}</span></span></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Features */}
        <section className="flex flex-col gap-8">
          <Heading center eyebrow="What it does" title={p.features.title} lead={p.features.lead} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.features.items.map(([ic, t, s]) => (
              <div key={t} className="flex flex-col gap-3 rounded-2xl border border-line p-5 sm:p-6">
                <span className="flex size-12 items-center justify-center rounded-xl bg-mint-100 text-green-700"><Icon name={ic} size={22} /></span>
                <h3 className="d-h3">{t}</h3>
                <p className="text-ink-2">{s}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Steps */}
        {p.steps && (
          <section className="flex flex-col gap-8">
            <Heading center eyebrow="Step by step" title={p.steps.title} lead={p.steps.lead} />
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {p.steps.items.map(([t, s], i) => (
                <li key={t} className="flex gap-4 rounded-2xl border border-line p-4 sm:flex-col sm:gap-3 sm:p-6">
                  <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl font-bold ${i % 2 ? "bg-gold text-forest" : "bg-forest text-gold"}`}>{i + 1}</span>
                  <span className="flex flex-col gap-1"><h3 className="d-h3">{t}</h3><p className="text-[15px] leading-6 text-ink-2 sm:text-[16px]">{s}</p></span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Reasons */}
        {p.reasons && (
          <section className="flex flex-col gap-6">
            <h2 className="d-h2">{p.reasons.title}</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {p.reasons.items.map(([t, s]) => (
                <div key={t} className="flex flex-col gap-2 rounded-2xl bg-mint-50 p-5 ring-1 ring-mint-200"><h3 className="text-[17px] font-bold leading-6">{t}</h3><p className="text-[15px] leading-6 text-ink-2">{s}</p></div>
              ))}
            </div>
          </section>
        )}

        {/* Plan */}
        <section className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-forest p-5 text-white sm:p-8 md:flex-row md:items-center">
          <div className="flex flex-col gap-2">
            <p className="d-eyebrow text-gold">Plan that fits: {p.plan.name}</p>
            <p className="d-lead max-w-[720px] text-mint-200">{p.plan.text}</p>
          </div>
          <Link href="/pharmacy-partner#pricing" className="press d-btn inline-flex h-12 shrink-0 items-center justify-center rounded-xl bg-gold px-5 text-forest hover:bg-gold-200 max-sm:w-full">Compare all plans</Link>
        </section>

        {/* FAQ */}
        <section className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-10">
          <Heading eyebrow="Questions" title="Asked by" accent="chemists" lead="Anything else? Ask us during your free demo." />
          <Faq items={p.faq} />
        </section>

        {/* Reading */}
        {reading.length > 0 && (
          <section className="flex flex-col gap-6">
            <h2 className="d-h3">Read next</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {reading.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="lift group flex flex-col gap-2 rounded-2xl border border-line p-5">
                  <h3 className="text-[17px] font-bold leading-6 group-hover:text-green-700">{r.title}</h3>
                  <p className="text-[15px] leading-6 text-ink-2">{r.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Other kinds of pharmacy */}
        <section aria-labelledby="others-h" className="flex flex-col gap-5">
          <h2 id="others-h" className="d-h3">MedMate for other kinds of pharmacy</h2>
          <ul className="pill-list flex flex-wrap gap-2">
            <li><Link href="/pharmacy-partner" className="d-caption inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 font-semibold text-ink-2 hover:border-green hover:text-green-700"><Icon name="store" size={16} />All features and pricing</Link></li>
            {others.map((o) => <li key={o.slug}><Link href={`/pharmacy-partner/${o.slug}`} className="d-caption inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 font-semibold text-ink-2 hover:border-green hover:text-green-700"><Icon name={o.icon} size={16} />{o.label}</Link></li>)}
          </ul>
        </section>
      </Container>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: `${p.h1} ${p.accent}`,
        description: p.description,
        url: `${SITE_URL}${path}`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": `${SITE_URL}/#org` },
        about: { "@type": "SoftwareApplication", name: "MedMate Partner console", applicationCategory: "BusinessApplication", url: `${SITE_URL}/pharmacy-partner` },
        inLanguage: "en-IN",
      }} />
    </main>
  );
}
