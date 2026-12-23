import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";
import { Footer, Header } from "@/components/chrome";
import { FloatingApp, GetAppDialog, MobileCta } from "@/components/get-app";
import { LangProvider } from "@/components/lang";
import { JsonLd } from "@/components/ui";
import { FOUNDER } from "@/lib/about";
import { qrSvg } from "@/lib/qr";
import { CIN, COMPANY, GA_ID, SOCIAL_PROFILES, DEFAULT_DESCRIPTION, GSTIN, SUPPORT, DEFAULT_TITLE, IOS_URL, OG_IMAGE, PLAY_URL, SITE_URL, downloadUrl, whatsappHref } from "@/lib/site";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"], display: "swap" });
// Serif for big headlines only (founder, 2026-11-09). Body, buttons and labels stay in Outfit.
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap", axes: ["opsz", "SOFT"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: "%s | MedMate" },
  description: DEFAULT_DESCRIPTION,
  applicationName: "MedMate",
  keywords: ["medicine delivery Bengaluru", "online pharmacy Bengaluru", "order medicines online", "pharmacy near me", "medicine delivery app", "upload prescription", "online doctor consultation", "sell medicines online", "MedMate"],
  alternates: { types: { "application/rss+xml": [{ url: "/blog/rss.xml", title: "MedMate blog" }] } },
  openGraph: {
    type: "website",
    siteName: "MedMate Pharmacy",
    locale: "en_IN",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, images: [OG_IMAGE.url] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: false },
  category: "health",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1B3D29",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const dialogUrl = downloadUrl("dialog");
  const [dialogQr, floatQr, footerQr] = await Promise.all([qrSvg(dialogUrl), qrSvg(downloadUrl("float")), qrSvg(downloadUrl("footer"))]);
  const sameAs = [...SOCIAL_PROFILES, PLAY_URL, IOS_URL].filter(Boolean);
  return (
    <html lang="en-IN" className={`${outfit.variable} ${fraunces.variable} antialiased`}>
      <body>
        <LangProvider>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:shadow-sh3">Skip to content</a>
        <Header />
        <div id="main">{children}</div>
        <Footer qr={footerQr} />
        <GetAppDialog qr={dialogQr} whatsapp={whatsappHref(dialogUrl)} />
        <FloatingApp qr={floatQr} />
        <MobileCta />
        </LangProvider>
        {GA_ID && (
          <>
            {/* Google Analytics 4: visit statistics only. Ads features and Google signals are off (see /privacy). */}
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('js',new Date());gtag('config','${GA_ID}',{allow_google_signals:false,allow_ad_personalization_signals:false});
(function(){var K='mm-conv';
document.addEventListener('submit',function(e){var f=e.target;if(!f||!f.getAttribute||(f.getAttribute('method')||'').toLowerCase()!=='post')return;var n=f.getAttribute('name');if(!n)return;var s=f.elements.namedItem('source');try{sessionStorage.setItem(K,JSON.stringify({form:n,source:(s&&s.value)||location.pathname}))}catch(_){}},true);
try{var c=JSON.parse(sessionStorage.getItem(K)||'null');if(c&&/\\/thanks\\/?$/.test(location.pathname)){sessionStorage.removeItem(K);gtag('event',c.form==='waitlist'?'sign_up':'generate_lead',{method:c.form,form_name:c.form,lead_source:String(c.source).slice(0,100)});}}catch(_){}})();`}</Script>
          </>
        )}
        <JsonLd data={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${SITE_URL}/#org`,
            name: "MedMate",
            alternateName: ["MedMate Pharmacy", "medmatepharmacy.com"],
            disambiguatingDescription: "MedMate of Bengaluru, India (medmatepharmacy.com), founded in 2026 by Roni Paul; not the Australian telehealth company of the same name.",
            legalName: COMPANY,
            url: SITE_URL,
            logo: `${SITE_URL}/logo.png`,
            address: { "@type": "PostalAddress", streetAddress: "2nd Floor, 190/108/2, Lakedew Residency, Haralur Main Road, HSR Layout", addressLocality: "Bengaluru", addressRegion: "Karnataka", postalCode: "560102", addressCountry: "IN" },
            ...(SUPPORT.phone || SUPPORT.email ? { contactPoint: { "@type": "ContactPoint", contactType: "customer support", areaServed: "IN", availableLanguage: ["English", "Hindi", "Kannada"], ...(SUPPORT.phone ? { telephone: SUPPORT.phone } : {}), ...(SUPPORT.email ? { email: SUPPORT.email } : {}) } } : {}),
            identifier: [...(CIN ? [{ "@type": "PropertyValue", propertyID: "CIN", value: CIN }] : []), { "@type": "PropertyValue", propertyID: "GSTIN", value: GSTIN }],
            taxID: GSTIN,
            areaServed: { "@type": "City", name: "Bengaluru", alternateName: "Bangalore" },
            slogan: "Care, delivered in minutes",
            foundingDate: "2026-07-14",
            founder: { "@type": "Person", "@id": "https://ronipaul.com#person", name: FOUNDER.name, jobTitle: FOUNDER.role, url: FOUNDER.site, image: `${SITE_URL}${FOUNDER.photo}`, sameAs: [FOUNDER.site, FOUNDER.linkedin, FOUNDER.instagram, FOUNDER.facebook] },
            ...(sameAs.length ? { sameAs } : {}),
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            name: "MedMate Pharmacy",
            alternateName: ["MedMate", "medmatepharmacy.com"],
            url: SITE_URL,
            inLanguage: "en-IN",
            publisher: { "@id": `${SITE_URL}/#org` },
            potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/search?q={search_term_string}` }, "query-input": "required name=search_term_string" },
          },
        ]} />
      </body>
    </html>
  );
}
