import Link from "next/link";
import { PlanSelect } from "@/components/plan-select";
import { Breadcrumbs, Container, Faq, Heading, Icon, JsonLd, PageFacts } from "@/components/ui";
import { PAGES_UPDATED, SRC } from "@/lib/sources";
import { POSTS } from "@/lib/blog";
import { ZONES } from "@/lib/areas";
import { COMPARE, COMPARE_COLS, DEVICES, ECOSYSTEM, FAQS, HERO_LIVE, HERO_SOON, PILLARS, PLANS, STEPS, TOOLKIT, type Cell } from "@/lib/partner";
import { CIN, COMPANY, GSTIN, SITE_URL, pageMeta } from "@/lib/site";
import { PARTNER_PAGES } from "@/lib/partner-pages";
import { DEMO_VIDEO, OWNER_STORIES, ytEmbed, ytThumb } from "@/lib/videos";

export const metadata = {
  ...pageMeta({
    title: ["Pharmacy billing and management software", "Pharmacy management software for medical shops", "Pharmacy billing software for chemists"],
    description: "Pharmacy billing software for medical stores: GST billing, batch and expiry tracking, credit khata and your own online store. ₹499/month, 3 months free.",
    path: "/pharmacy-partner",
  }),
  keywords: ["pharmacy billing software", "pharmacy ERP", "GST billing software for pharmacy", "medical store software Bengaluru", "sell medicines online", "online store for pharmacy", "pharmacy POS", "credit khata app", "MedMate Partner console", "Namma MedMate"],
};

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
const field = "h-12 w-full rounded-xl border-[1.5px] border-line-2 bg-surface px-3.5 text-[16px] outline-none placeholder:text-faint focus:border-green focus:ring-[3px] focus:ring-mint-200";

function Soon({ dark }: { dark?: boolean }) {
  return <span className={`d-tag rounded-md px-2 py-0.5 ${dark ? "bg-gold text-forest" : "bg-gold-50 text-gold-ink ring-1 ring-gold-100"}`}>Coming soon</span>;
}

function Mark({ v }: { v: Cell }) {
  if (v === "soon") return <Soon />;
  if (v === 1) return <span className="inline-flex size-7 items-center justify-center rounded-full bg-mint-100 text-green-700"><Icon name="check" size={16} /><span className="sr-only">Yes</span></span>;
  if (v === 0.5) return <span className="font-bold text-faint" aria-label="Partly">—</span>;
  return <span className="inline-flex size-7 items-center justify-center rounded-full bg-red-bg text-red"><Icon name="x" size={14} /><span className="sr-only">No</span></span>;
}

export default function PharmacyPartner() {
  const posts = POSTS.filter((p) => p.topic === "pharmacies");
  return (
    <main>
      {/* Hero */}
      <section className="brand-zone relative overflow-hidden text-white">
        <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative flex flex-col gap-6 pt-8">
          <div className="[&_a]:text-mint-200 [&_a:hover]:text-white [&_span[aria-current]]:text-white"><Breadcrumbs base={SITE_URL} items={[["Home", "/"], ["For pharmacies", "/pharmacy-partner"]]} /></div>
          <div className="grid items-center gap-10 pb-10 sm:gap-12 sm:pb-16 lg:grid-cols-[1fr_1.05fr] lg:pb-24">
            <div className="flex flex-col gap-5 sm:gap-6">
              <p className="d-eyebrow flex items-center gap-2 text-gold"><span className="h-px w-6 bg-gold" />MedMate Partner console · Pharmacy billing software</p>
              <h1 className="d-hero">Pharmacy billing software for your counter, <span className="text-gold">with your online store next.</span></h1>
              <p className="d-lead max-w-[580px] text-mint-200">The MedMate Partner console runs a neighbourhood chemist’s whole counter: GST billing, stock and expiry, purchases, prescriptions, customers and credit khata, on the laptop, tablet or phone you already have. Your own online store, local delivery and doctor consultations are coming soon in Bengaluru.</p>
              <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-white"><span className="text-[28px] font-extrabold leading-none tracking-[-0.02em] text-gold">₹499</span><span className="font-semibold">a month after 3 free months.</span><span className="text-mint-200">No setup charge, and you can stop any time.</span><a href="#pricing" className="inline-block py-1 font-semibold text-gold underline underline-offset-4 hover:text-white">See all 4 plans</a></p>
              <div className="flex flex-wrap gap-3">
                <a href="#register" className="press d-btn inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gold px-5 text-forest hover:bg-gold-200 max-sm:w-full">Book a free demo<Icon name="chev-r" size={18} /></a>
                <a href="#console" className="press d-btn inline-flex h-12 items-center justify-center rounded-xl px-5 text-white ring-[1.5px] ring-white/40 hover:bg-white/10 max-sm:w-full">See the console</a>
              </div>
              <div className="grid max-w-[560px] gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/15 sm:grid-cols-2">
                <div className="flex flex-col gap-2"><p className="d-tag w-fit rounded-md bg-mint-100 px-2 py-0.5 text-green-700">Live today</p><ul className="flex flex-col gap-1.5">{HERO_LIVE.map((t) => <li key={t} className="d-caption flex items-center gap-2 font-semibold text-white"><Icon name="check" size={14} className="text-gold" />{t}</li>)}</ul></div>
                <div className="flex flex-col gap-2"><p className="d-tag w-fit rounded-md bg-gold px-2 py-0.5 text-forest">Coming soon</p><ul className="flex flex-col gap-1.5">{HERO_SOON.map((t) => <li key={t} className="d-caption flex items-center gap-2 font-semibold text-mint-200"><Icon name="clock" size={14} className="text-mint-200" />{t}</li>)}</ul></div>
              </div>
            </div>
            {/* Pharmacy photo with the console on top: the shop and the software together */}
            <div className="relative mx-auto w-full max-w-[640px] pb-[22%]">
              <div className="relative w-[86%] overflow-hidden rounded-[32px] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.5)] ring-1 ring-white/20">
                <img src="/partner/pharmacist-800.webp" srcSet="/partner/pharmacist-800.webp 800w, /partner/pharmacist-1600.webp 1600w" sizes="(min-width: 1024px) 560px, 90vw" alt="A pharmacist arranging medicines on the shelves of a neighbourhood chemist shop" width={1600} height={1067} fetchPriority="high" className="aspect-[5/4] w-full object-cover object-[22%_center]" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/60 via-forest/0 to-forest/0" aria-hidden />
              </div>
              <img src="/partner/console-desktop.webp" srcSet="/partner/console-desktop-800.webp 800w, /partner/console-desktop.webp 1400w" sizes="(min-width: 1024px) 410px, 58vw" alt="MedMate Partner console dashboard: today’s sales, orders, prescriptions and stock alerts" width={1400} height={1001} className="absolute bottom-[3%] right-[5%] w-[64%] drop-shadow-[0_24px_32px_rgb(0_0_0/0.45)]" />
              <img src="/partner/console-phone.webp" srcSet="/partner/console-phone-240.webp 240w, /partner/console-phone.webp 420w" sizes="(min-width: 1024px) 115px, 17vw" alt="MedMate Partner app on a phone: today’s sales, online store switch and quick actions" width={420} height={868} className="absolute bottom-0 right-0 w-[18%] drop-shadow-[0_20px_30px_rgb(0_0_0/0.45)]" />
              <div className="anim-float absolute left-4 top-4 flex items-center gap-3 rounded-2xl bg-surface p-3 pr-4 text-ink shadow-sh3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-forest text-gold"><Icon name="store" /></span>
                <span className="flex flex-col leading-tight"><span className="text-[15px] font-bold">Your counter, online</span><span className="d-caption text-muted">Walk-in and online sales in one view</span></span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Devices */}
      <section id="console" className="scroll-mt-20 bg-forest py-14 text-white lg:py-24">
        <Container className="flex flex-col gap-8 sm:items-center sm:text-center lg:gap-10">
          <div className="flex flex-col gap-3 sm:items-center">
            <p className="d-eyebrow text-gold">One console. Every screen.</p>
            <h2 className="d-h2">Works on the laptop, tablet and phone in your shop</h2>
            <p className="d-lead max-w-[640px] text-mint-200">The back office on your laptop, quick billing on a tablet at the counter, and the whole shop on your phone. Every screen shows the same numbers, updated as you sell.</p>
          </div>
          <div className="relative w-full max-w-[960px]">
            <img src="/partner/console-tablet.webp" alt="MedMate Partner console on a tablet at the pharmacy counter" width={1100} height={723} loading="lazy" className="mx-auto w-[86%] drop-shadow-[0_30px_40px_rgb(0_0_0/0.45)]" />
            <img src="/partner/console-phone.webp" srcSet="/partner/console-phone-240.webp 240w, /partner/console-phone.webp 420w" sizes="(min-width: 1024px) 211px, 20vw" alt="MedMate Partner console on a pharmacist’s phone" width={420} height={868} loading="lazy" className="absolute -bottom-4 right-0 w-[22%] drop-shadow-[0_20px_30px_rgb(0_0_0/0.45)]" />
          </div>
          <ul className="pill-list flex flex-wrap gap-2 sm:justify-center">
            {DEVICES.map(([ic, t]) => <li key={t} className="d-caption flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 font-semibold text-mint-200 ring-1 ring-white/15"><Icon name={ic} size={16} className="text-gold" />{t}</li>)}
          </ul>
        </Container>
      </section>

      <Container className="flex flex-col gap-16 py-14 lg:gap-28 lg:py-24">
        {/* Demo video */}
        <section id="demo" aria-labelledby="demo-h" className="grid scroll-mt-20 items-start gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
          <div className="overflow-hidden rounded-3xl bg-forest ring-1 ring-line">
            {DEMO_VIDEO.youtubeId ? (
              <iframe src={ytEmbed(DEMO_VIDEO.youtubeId)} title={DEMO_VIDEO.title} loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen className="aspect-video w-full" />
            ) : (
              <div className="relative">
                <img src={DEMO_VIDEO.poster} alt="MedMate Partner console demo video: billing, GST and expiry" width={1280} height={720} loading="lazy" className="aspect-video w-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-forest/35">
                  <span className="flex items-center gap-3 rounded-full bg-white/95 py-2 pl-2 pr-5 font-semibold text-forest shadow-lg">
                    <span className="flex size-11 items-center justify-center rounded-full bg-gold text-forest"><Icon name="play" size={20} fill /></span>Demo video coming soon
                  </span>
                </div>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-4">
            <p className="d-eyebrow text-green-700">Watch the demo · {DEMO_VIDEO.length}</p>
            <h2 id="demo-h" className="d-h2">See the whole console, <span className="text-green">screen by screen</span></h2>
            <p className="text-ink-2">A real pharmacy account, from the first bill of the day to the GST report at month-end. Jump to the part you care about:</p>
            <ol className="flex flex-col divide-y divide-line rounded-2xl border border-line">
              {DEMO_VIDEO.chapters.map(([t, label]) => (
                <li key={t}>
                  {DEMO_VIDEO.youtubeId ? (
                    <a href={`https://www.youtube.com/watch?v=${DEMO_VIDEO.youtubeId}&t=${t.split(":").reduce((a, b) => a * 60 + Number(b), 0)}s`} target="_blank" rel="noopener" className="flex items-center gap-3 px-4 py-2.5 text-[15px] hover:bg-mint-50"><span className="w-10 font-mono text-[13px] text-green-700">{t}</span>{label}</a>
                  ) : (
                    <span className="flex items-center gap-3 px-4 py-2.5 text-[15px] text-ink-2"><span className="w-10 font-mono text-[13px] text-muted">{t}</span>{label}</span>
                  )}
                </li>
              ))}
            </ol>
          </div>
          {DEMO_VIDEO.youtubeId && DEMO_VIDEO.uploadDate && (
            <JsonLd data={{
              "@context": "https://schema.org", "@type": "VideoObject", name: DEMO_VIDEO.title, description: DEMO_VIDEO.description,
              thumbnailUrl: [ytThumb(DEMO_VIDEO.youtubeId)], uploadDate: DEMO_VIDEO.uploadDate,
              embedUrl: ytEmbed(DEMO_VIDEO.youtubeId), contentUrl: `https://www.youtube.com/watch?v=${DEMO_VIDEO.youtubeId}`,
              publisher: { "@id": `${SITE_URL}/#org` },
            }} />
          )}
        </section>

        {/* The chemist behind the counter */}
        <section className="grid items-start gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          <div className="flex flex-col gap-6">
            <Heading eyebrow="Made for the chemist behind the counter" title="Your counter, your customers, your" accent="neighbourhood" lead="You know your regulars by name and their medicines by heart. MedMate keeps that relationship yours, and gives your shop the speed and reach of the big e-pharmacies." />
            <a href="#register" className="press d-btn inline-flex h-12 w-fit items-center justify-center gap-2 rounded-xl bg-green px-5 text-white hover:bg-green-700 max-sm:w-full">Book a free demo<Icon name="chev-r" size={18} /></a>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4">
            {([
              ["tag", "You set your prices", "Your shop decides its prices, always within MRP, online and at the counter."],
              ["user", "Your brand, your customers", "Your shop name on the app; every customer stays yours."],
              ["phone", "No new hardware", "Use the laptop, tablet or phone already in your shop."],
              ["check", "Staff learn it in a day", "We migrate your data and train your team on WhatsApp or on-site."],
            ] as const).map(([ic, t, s]) => (
              <li key={t} className="flex flex-col gap-2 rounded-2xl border border-line p-4 sm:gap-3 sm:p-5">
                <span className="flex size-10 items-center justify-center rounded-xl bg-mint-100 text-green-700 sm:size-11"><Icon name={ic} /></span>
                <span className="text-[15px] font-bold leading-5 sm:text-[17px] sm:leading-6">{t}</span>
                <span className="text-[14px] leading-5 text-ink-2 sm:text-[15px] sm:leading-6">{s}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Everything in one place */}
        <section id="features" className="flex scroll-mt-20 flex-col gap-8 lg:gap-10">
          <Heading center eyebrow="Everything in one place" title="One console for the whole" accent="pharmacy" lead="Walk-in billing, online orders, prescriptions, inventory and credit in one place, instead of a drawer full of registers, and no aggregator taking your customers." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map(([ic, t, s, status]) => (
              <div key={t} className="flex flex-col gap-3 rounded-2xl border border-line p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className={`flex size-12 items-center justify-center rounded-xl ${status === "soon" ? "bg-gold-50 text-gold-ink" : "bg-mint-100 text-green-700"}`}><Icon name={ic} size={22} /></span>
                  {status === "soon" ? <Soon /> : <span className="d-tag rounded-md bg-mint-100 px-2 py-0.5 text-green-700">Live today</span>}
                </div>
                <h3 className="d-h3">{t}</h3>
                <p className="text-ink-2">{s}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Toolkit */}
        <section className="flex flex-col gap-8 lg:gap-10">
          <Heading center eyebrow="The complete toolkit" title="Every tool your counter" accent="needs" lead="Whether you run a street-corner shop or a hospital pharmacy, billing, stock, buying, reports and legal records sit in the same console, with one login and nothing extra to buy." />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLKIT.map(([ic, t, s]) => (
              <div key={t} className="flex gap-3 rounded-2xl bg-mint-50 p-4 ring-1 ring-mint-200 sm:gap-4 sm:p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-surface text-green-700"><Icon name={ic} /></span>
                <span className="flex flex-col gap-1"><h3 className="text-[17px] font-bold leading-6">{t}</h3><p className="text-[15px] leading-6 text-ink-2">{s}</p></span>
              </div>
            ))}
          </div>
        </section>

        {/* Kinds of pharmacy: sub-pages */}
        <section aria-labelledby="kinds-h" className="flex flex-col gap-8 lg:gap-10">
          <div className="flex flex-col gap-3 sm:items-center sm:text-center">
            <p className="d-eyebrow text-green-700">Built for every kind of pharmacy</p>
            <h2 id="kinds-h" className="d-h2">See how it works for a shop <span className="text-green">like yours</span></h2>
            <p className="d-lead max-w-[640px] text-ink-2 sm:mx-auto">A single counter, a hospital pharmacy, a chain of branches or a shop getting ready to sell online: each runs differently, so each has its own guide.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PARTNER_PAGES.map((k) => (
              <Link key={k.slug} href={`/pharmacy-partner/${k.slug}`} className="lift group flex flex-col gap-3 rounded-2xl border border-line p-5 sm:p-6">
                <span className="flex size-12 items-center justify-center rounded-xl bg-mint-100 text-green-700"><Icon name={k.icon} size={22} /></span>
                <h3 className="d-h3 group-hover:text-green-700">{k.label}</h3>
                <p className="text-[15px] leading-6 text-ink-2">{k.description}</p>
                <span className="d-caption mt-auto inline-flex items-center gap-1 font-semibold text-green">Read the guide<Icon name="chev-r" size={14} /></span>
              </Link>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="flex scroll-mt-20 flex-col gap-8 lg:gap-10">
          <Heading center eyebrow="How it works" title="Live in about a" accent="week" lead="There is no long migration and nothing to pay upfront. We set everything up, and most staff are comfortable with it after a day." />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([ic, t, s], i) => (
              <li key={t} className="flex gap-4 rounded-2xl border border-line p-4 sm:flex-col sm:gap-3 sm:p-6">
                <div className="flex shrink-0 items-start justify-between sm:items-center">
                  <span className={`flex size-11 items-center justify-center rounded-xl font-bold sm:size-12 ${i % 2 ? "bg-gold text-forest" : "bg-forest text-gold"}`}>{i + 1}</span>
                  <Icon name={ic} size={22} className="hidden text-faint sm:block" />
                </div>
                <div className="flex min-w-0 flex-col gap-1 sm:contents">
                  <h3 className="d-h3">{t}</h3>
                  <p className="text-[15px] leading-6 text-ink-2 sm:text-[16px]">{s}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Comparison */}
        <section id="different" className="flex scroll-mt-20 flex-col gap-8 lg:gap-10">
          <Heading center eyebrow="Compare" title="How MedMate compares with other ways to run a" accent="pharmacy" lead="A paper register, ordinary billing software, and large online pharmacies or 10-minute delivery apps each do part of the job. Here is what each one gives a neighbourhood chemist, with what is live today and what is coming soon marked plainly." />
          <p className="d-caption -mb-6 flex items-center justify-center gap-1.5 text-muted sm:hidden"><Icon name="chev-l" size={14} />Swipe to compare<Icon name="chev-r" size={14} /></p>
          <div className="no-scrollbar relative -mx-4 overflow-x-auto px-4">
            <table className="w-full min-w-[640px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-line text-left">
              <caption className="sr-only">How MedMate compares with a paper register, ordinary billing software and online pharmacies or delivery apps</caption>
              <thead>
                <tr>
                  <th scope="col" className="sticky left-0 z-10 bg-surface-2 p-3 text-[14px] font-semibold text-muted sm:p-4">Feature</th>
                  {COMPARE_COLS.map((c, i) => <th key={c} scope="col" className={`p-3 text-center text-[13px] font-semibold sm:p-4 sm:text-[14px] ${i === 3 ? "bg-forest text-white" : "bg-surface-2 text-ink-2"}`}>{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([label, ...cells]) => (
                  <tr key={label}>
                    <th scope="row" className="sticky left-0 z-10 border-t border-line bg-surface p-3 text-[14px] font-medium sm:p-4 sm:text-[15px]">{label}</th>
                    {cells.map((v, i) => <td key={i} className={`border-t border-line p-3 text-center sm:p-4 ${i === 3 ? "bg-mint-50" : ""}`}><Mark v={v} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="d-caption text-center text-muted">Set up the console now and your shop is ready for online orders the day they open in Bengaluru. Read the full guide: <Link href="/blog/pharmacy-software-vs-online-pharmacy-vs-delivery-apps" className="inline-block py-1 font-semibold text-green underline underline-offset-2">local pharmacy, online pharmacy or delivery app?</Link></p>
        </section>

        {/* Owner stories: real, recorded owners only (src/lib/videos.ts) */}
        <section id="stories" aria-labelledby="stories-h" className="flex scroll-mt-20 flex-col gap-8">
          <Heading center eyebrow="Testimonials" title="Testimonial of our" accent="Partners" lead="Pharmacy owners who run their counter on MedMate, in their own words." />
          <div className="grid gap-4 md:grid-cols-3">
            {OWNER_STORIES.map((v, i) => v.youtubeId ? (
              <figure key={v.youtubeId} className="flex flex-col overflow-hidden rounded-2xl border border-line">
                <iframe src={ytEmbed(v.youtubeId)} title={v.title || `${v.name}, ${v.shop}`} loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen className={`w-full ${v.vertical ? "aspect-[9/16]" : "aspect-video"}`} />
                <figcaption className="flex flex-col gap-2 p-5">
                  {v.quote && <blockquote className="text-[16px] leading-6 text-ink">“{v.quote}”</blockquote>}
                  <p className="d-caption font-semibold text-ink-2">{v.name}<span className="font-normal text-muted"> · {v.shop}, {v.area}</span></p>
                </figcaption>
              </figure>
            ) : (
              <div key={i} className="flex flex-col overflow-hidden rounded-2xl border-[1.5px] border-dashed border-mint-200 bg-mint-50/50">
                <div className="flex aspect-video items-center justify-center bg-mint-100/60">
                  <span className="flex size-14 items-center justify-center rounded-full bg-white text-green-700 shadow-sm"><Icon name="video" size={26} /></span>
                </div>
                <div className="flex flex-col gap-1 p-5">
                  <p className="text-[17px] font-bold leading-6">Partner testimonial</p>
                  <p className="d-caption text-muted">Video coming soon</p>
                </div>
              </div>
            ))}
          </div>
          <p className="d-caption text-center text-muted">Already using MedMate and happy to share your story? <a href="#register" className="font-semibold text-green underline underline-offset-4">Tell us here</a> and we will come to your shop to record it.</p>
          {OWNER_STORIES.filter((v) => v.youtubeId && v.uploadDate).map((v) => (
            <JsonLd key={v.youtubeId} data={{
              "@context": "https://schema.org", "@type": "VideoObject", name: v.title || `${v.name}, ${v.shop}`, description: v.description || v.quote,
              thumbnailUrl: [ytThumb(v.youtubeId)], uploadDate: v.uploadDate, embedUrl: ytEmbed(v.youtubeId), contentUrl: `https://www.youtube.com/watch?v=${v.youtubeId}`,
            }} />
          ))}
        </section>

        {/* Who is behind MedMate: only facts we can show */}
        <section aria-labelledby="who-h" className="grid gap-6 rounded-3xl bg-surface-2 p-5 ring-1 ring-line sm:p-8 lg:grid-cols-[1fr_1.4fr] lg:gap-10">
          <div className="flex flex-col gap-3">
            <p className="d-eyebrow text-green-700">Who is behind MedMate</p>
            <h2 id="who-h" className="d-h2">A registered Bengaluru company, <span className="text-green">not a reseller</span></h2>
            <p className="text-ink-2">We build and support the console ourselves, from our office in HSR Layout. You deal with the same team before and after you sign up, and you can check every detail below.</p>
            <div className="flex flex-wrap gap-3 pt-1"><Link href="/about" className="inline-block py-1 font-semibold text-green underline underline-offset-4">About MedMate</Link><Link href="/contact" className="inline-block py-1 font-semibold text-green underline underline-offset-4">Contact and grievances</Link></div>
          </div>
          <dl className="grid gap-3 sm:grid-cols-2">
            {([
              ["Company", COMPANY],
              ["CIN", CIN],
              ["GSTIN", GSTIN],
              ["Founder", "Roni Paul"],
              ["Your data", "Backed up and encrypted every day; download your records whenever you want"],
              ["Drug licences", "Your shop keeps its own licence; MedMate never holds stock"],
            ] as [string, string][]).map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1 rounded-2xl bg-surface p-4 ring-1 ring-line"><dt className="d-caption font-semibold uppercase tracking-wide text-muted">{k}</dt><dd className="text-[15px] font-medium text-ink">{k === "Founder" ? <><a href="https://ronipaul.com" className="inline-block py-0.5 text-green underline underline-offset-2">Roni Paul</a>, who grew up in a family that runs a pharmacy and a drug-distribution business</> : v}</dd></div>
            ))}
          </dl>
        </section>

        {/* Pricing */}
        <section id="pricing" className="flex scroll-mt-20 flex-col gap-8 lg:gap-10">
          <Heading center eyebrow="Simple pricing" title="Plans that grow with your" accent="pharmacy" lead="Every plan is free for the first 3 months. There is no setup charge and no contract: move up a plan or stop whenever you like, and your records stay yours. Paying yearly saves up to ₹4,300." />
          <div className="grid gap-4 pt-2 md:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => (
              <div key={p.name} className={`relative flex flex-col gap-4 rounded-3xl p-5 sm:p-6 ${p.popular ? "bg-forest text-white shadow-sh3" : "border border-line"}`}>
                {p.popular && <span className="d-tag absolute -top-3 left-6 rounded-md bg-gold px-2.5 py-1 text-forest">MOST POPULAR</span>}
                <div className="flex flex-col gap-1">
                  <h3 className="d-h3">{p.name}</h3>
                  <p className={`text-[15px] ${p.popular ? "text-mint-200" : "text-ink-2"}`}>{p.line}</p>
                </div>
                <p className="flex items-end gap-1"><span className={`text-[40px] font-extrabold leading-none tracking-[-0.03em] ${p.popular ? "text-gold" : "text-forest"}`}>{inr(p.price)}</span><span className={`pb-1 ${p.popular ? "text-mint-200" : "text-muted"}`}>/month</span></p>
                <p className={`d-caption w-fit rounded-md px-2 py-1 font-semibold ${p.popular ? "bg-white/10 text-gold" : "bg-gold-50 text-gold-ink"}`}>First 3 months free</p>
                <ul className="flex flex-1 flex-col gap-2 text-[15px]">
                  {p.plus && <li className={`font-semibold ${p.popular ? "text-white" : "text-ink"}`}>Everything in {p.plus}, plus:</li>}
                  {p.features.map((f) => <li key={f} className="flex items-start gap-2"><Icon name="check" size={16} className={`mt-1 ${p.popular ? "text-gold" : "text-green"}`} /><span className={p.popular ? "text-mint-200" : "text-ink-2"}>{f}</span></li>)}
                </ul>
                <a href="#register" data-plan={p.name} className={`press d-btn inline-flex h-12 items-center justify-center rounded-xl px-5 ${p.popular ? "bg-gold text-forest hover:bg-gold-200" : "border-[1.5px] border-green text-green hover:bg-mint-50"}`}>Get started</a>
              </div>
            ))}
          </div>
          <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-mint-50 p-5 ring-1 ring-mint-200 sm:p-6 md:flex-row md:items-center">
            <div className="flex flex-col gap-1">
              <h3 className="d-h3">Running two or more branches?</h3>
              <p className="max-w-[720px] text-ink-2">We price chains separately. You get one dashboard for every branch, stock transfers between shops, separate logins and prices for each branch, combined reports and faster onboarding.</p>
            </div>
            <a href="#register" data-plan="Multi-branch" className="press d-btn inline-flex h-12 shrink-0 items-center justify-center rounded-xl bg-green px-5 text-white hover:bg-green-700 max-sm:w-full">Get a custom quote</a>
          </div>
        </section>

        {/* Ecosystem */}
        <section className="flex flex-col gap-8 lg:gap-10">
          <Heading center eyebrow="Not just software" title="An ecosystem around your" accent="counter" lead="Distributor catalogues, insurance claims, payments and compliance: the connections that make a pharmacy easier to run. Each one says exactly where it stands." />
          <div className="grid gap-4 md:grid-cols-2">
            {ECOSYSTEM.map(([ic, t, s, status]) => (
              <div key={t} className="flex gap-3 rounded-2xl border border-line p-4 sm:gap-4 sm:p-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-mint-100 text-green-700 sm:size-12"><Icon name={ic} size={22} /></span>
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2"><h3 className="d-h3">{t}</h3><span className={`d-tag rounded-md px-2 py-0.5 ${status === "Live" ? "bg-mint-100 text-green-700" : "bg-gold-50 text-gold-ink ring-1 ring-gold-100"}`}>{status}</span></div>
                  <p className="text-ink-2">{s}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Register */}
        <section id="register" aria-labelledby="register-h" className="grid scroll-mt-20 gap-8 rounded-3xl border border-line p-5 shadow-sh2 sm:rounded-[32px] sm:p-6 md:p-10 lg:grid-cols-[1fr_1.25fr] lg:gap-10">
          <div className="flex flex-col gap-4">
            <p className="d-eyebrow text-green-700">Book a free demo</p>
            <h2 id="register-h" className="d-h2">Own the future of pharmacy in your <span className="text-green">neighbourhood</span></h2>
            <p className="text-ink-2">Run your whole shop on one console today, and be first live when local delivery opens. Tell us about your shop and we will set up a 20-minute demo on WhatsApp or at your counter.</p>
            <ul className="flex flex-col gap-2 text-ink-2">
              {["Free to start: first 3 months free", "Live in about 7 days, data migrated for you", "No setup charge, stop any time"].map((t) => <li key={t} className="flex items-center gap-2"><Icon name="check" size={16} className="text-green" />{t}</li>)}
            </ul>
          </div>
          {/* Netlify Forms collects submissions on the live site (Netlify → Forms). It does not submit on the local dev server. */}
          <form name="pharmacy-partner" method="POST" action="/pharmacy-partner/thanks" data-netlify="true" netlify-honeypot="company-website" data-waitlist className="grid gap-4 sm:grid-cols-2">
            <input type="hidden" name="form-name" value="pharmacy-partner" />
            <p className="hidden"><label>Leave this empty <input name="company-website" tabIndex={-1} autoComplete="off" /></label></p>
            <label className="flex flex-col gap-1.5 sm:col-span-2"><span className="d-caption font-semibold text-ink-2">Pharmacy name</span><input name="pharmacy" required minLength={3} placeholder="Sri Sai Medicals" className={field} /></label>
            <label className="flex flex-col gap-1.5"><span className="d-caption font-semibold text-ink-2">Owner’s name</span><input name="owner" required autoComplete="name" className={field} /></label>
            <label className="flex flex-col gap-1.5"><span className="d-caption font-semibold text-ink-2">Mobile number (WhatsApp)</span><input name="phone" required type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} title="10-digit Indian mobile number" placeholder="98450 12345" autoComplete="tel-national" className={field} /></label>
            <label className="flex flex-col gap-1.5"><span className="d-caption font-semibold text-ink-2">Area or locality</span><input name="area" required placeholder="Jayanagar 4th Block" className={field} /></label>
            <label className="flex flex-col gap-1.5"><span className="d-caption font-semibold text-ink-2">City</span><input name="city" required defaultValue="Bengaluru" className={field} /></label>
            <label className="flex flex-col gap-1.5"><span className="d-caption font-semibold text-ink-2">Plan you are interested in</span>
              <select name="plan" defaultValue="Not sure yet" className={field}>
                {["Not sure yet", ...PLANS.map((p) => `${p.name} (${inr(p.price)}/month)`), "Multi-branch (custom quote)"].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1.5"><span className="d-caption font-semibold text-ink-2">Demo</span>
              <select name="demo" defaultValue="WhatsApp video call" className={field}>
                <option>WhatsApp video call</option>
                <option>At my pharmacy</option>
              </select>
            </label>
            <label className="flex items-start gap-2.5 sm:col-span-2"><input type="checkbox" name="consent" required className="mt-1 size-4 accent-[var(--color-green)]" /><span className="d-caption text-ink-2">I agree that MedMate may contact me on WhatsApp or by phone about a demo. See the <a href="/privacy" className="inline-block py-1 font-semibold text-green-700 underline">privacy notice</a>.</span></label>
            <button type="submit" className="press d-btn h-12 rounded-xl bg-green px-5 text-white hover:bg-green-700 sm:col-span-2">Book my free demo</button>
          </form>
        </section>

        {/* FAQ */}
        <section className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-10">
          <Heading eyebrow="Questions" title="What chemists usually" accent="ask" lead="Anything else? Book a demo and ask us on the call." />
          <Faq items={FAQS} />
        </section>

        {/* Areas */}
        <section aria-labelledby="areas-h" className="flex flex-col gap-6 lg:gap-8">
          <Heading eyebrow="Across Bengaluru" title="Onboarding chemists in every part of the" accent="city" lead="Book a demo and we will tell you your area’s status." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ZONES.map((z) => (
              <div key={z.slug} className="flex flex-col gap-2 rounded-2xl border border-line p-5">
                <h3 id={z.slug === "south-bengaluru" ? "areas-h" : undefined} className="flex items-center gap-2 text-[17px] font-bold"><Icon name="pin" size={18} className="text-green-700" />{z.zone}</h3>
                <p className="text-[15px] leading-6 text-ink-2">{z.areas.map((a, i) => <span key={a.slug}>{i > 0 && " · "}<Link href={`/bengaluru/${a.slug}`} className="inline-block py-1 hover:text-green-700 hover:underline">{a.name}</Link></span>)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Blog */}
        <section className="flex flex-col gap-6">
          <h2 className="d-h3">For pharmacies: from the blog</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="lift group flex flex-col gap-2 rounded-2xl border border-line p-5 sm:p-6">
                <h3 className="d-h3 group-hover:text-green-700">{p.title}</h3>
                <p className="text-ink-2">{p.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <PageFacts updated={PAGES_UPDATED} sources={[SRC.gst, SRC.cbic, SRC.gstMedicines, SRC.dca, SRC.nppa, SRC.pci]} />
      </Container>

      <PlanSelect />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "MedMate Partner console",
        alternateName: "Namma MedMate Partner console",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Pharmacy management, billing and online store",
        operatingSystem: "Web browser on desktop, tablet and phone",
        description: "One console for pharmacies: GST billing and POS, batch-wise inventory with expiry alerts, purchases, prescriptions, CRM and credit khata, with an online store and delivery launching soon in Bengaluru.",
        url: `${SITE_URL}/pharmacy-partner`,
        dateModified: PAGES_UPDATED,
        image: `${SITE_URL}/partner/console-desktop.webp`,
        publisher: { "@id": `${SITE_URL}/#org` },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          price: Math.min(...PLANS.map((p) => p.price)),
          lowPrice: Math.min(...PLANS.map((p) => p.price)),
          highPrice: Math.max(...PLANS.map((p) => p.price)),
          offerCount: PLANS.length,
          offers: PLANS.map((p) => ({ "@type": "Offer", name: p.name, price: p.price, priceCurrency: "INR", description: `${p.line} First 3 months free.`, priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "INR", unitText: "MONTH" } })),
        },
      }} />
    </main>
  );
}
