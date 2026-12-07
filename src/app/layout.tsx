import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { IntentPrefetch } from "@/components/IntentPrefetch";
import { NavProgress } from "@/components/NavProgress";
import { JsonLd } from "@/components/JsonLd";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

// Every page reads the Cloudflare D1 database (the shared frame shows launches,
// deals and ads), and D1 only exists while serving a request. The data itself
// is cached with unstable_cache.
export const dynamic = "force-dynamic";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "IndieShip — Launch your product. Get found every day.",
    template: "%s | IndieShip",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "product launch",
    "launch directory",
    "startup directory",
    "Product Hunt alternative",
    "indie makers",
    "SaaS launch",
    "AI tools",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Paste the code from Google Search Console's "HTML tag" method into this env var
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    }),
    // Bing Webmaster Tools ownership check (not a secret)
    other: { "msvalidate.01": "3D65633D5547C542DFF586A3938C2931" },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // The night edition script below sets data-theme before React loads
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Pick day or night edition before the page paints, so it never flashes */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("wl-edition");if(t!=="day"&&t!=="night")t=matchMedia("(prefers-color-scheme: dark)").matches?"night":"day";document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Who we are, on every page, so search engines and AI tools can tie pages together */}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                url: SITE_URL,
                name: SITE_NAME,
                description: SITE_DESCRIPTION,
                inLanguage: "en",
                publisher: { "@id": `${SITE_URL}/#organization` },
              },
              {
                "@type": "Organization",
                "@id": `${SITE_URL}/#organization`,
                name: SITE_NAME,
                url: SITE_URL,
                logo: `${SITE_URL}/icon.svg`,
                description: SITE_DESCRIPTION,
              },
            ],
          }}
        />
        <NavProgress />
        {children}
        <IntentPrefetch />
        <Script
          src="https://orbit-relay.orbit-relay.workers.dev/t.js"
          data-site="9209229d7b03e5bc2d76"
          strategy="afterInteractive"
        />
        {/* MetricFast: visitor and revenue analytics (the website id is public) */}
        <Script
          src="https://metricfa.st/script.js"
          data-website-id="mfid_73raPXAlGNPaBWJ1labHL"
          data-domain="indieship.app"
          data-mode="cookie"
          strategy="afterInteractive"
        />
        {/* Microsoft Clarity: heatmaps and session recordings (project id is public) */}
        <Script id="ms-clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zowdopzxgx");`}
        </Script>
      </body>
    </html>
  );
}
