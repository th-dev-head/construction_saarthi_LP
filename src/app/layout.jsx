import Script from "next/script";
import ScrollToTop from "../components/common/ScrollToTop";
import "../index.css";

export const viewport = {
  themeColor: "#B02E0C",
};

export const metadata = {
  title: "ConstructionSaarthi | Construction Management & Free Calculators",
  description:
    "Manage construction sites smarter with ConstructionSaarthi. Explore free concrete, steel, brick, plaster, and cost calculators plus practical construction guides.",
  keywords:
    "Construction management, AI tools, material tracking, cost calculation, construction planning, concrete calculator, steel weight calculator",
  authors: [{ name: "ConstructionSaarthi" }],
  alternates: {
    canonical: "https://www.constructionsaarthi.com/",
  },
  openGraph: {
    type: "website",
    url: "https://www.constructionsaarthi.com/",
    siteName: "ConstructionSaarthi",
    title: "ConstructionSaarthi | AI-powered construction management",
    description:
      "Manage construction sites smarter with Construction Saarthi. AI-powered tools for planning, material tracking, and cost calculation.",
    images: [
      {
        url: "https://www.constructionsaarthi.com/cs.png",
        width: 1200,
        height: 630,
        alt: "ConstructionSaarthi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ConstructionSaarthi | AI-powered construction management",
    description:
      "Manage construction sites smarter with Construction Saarthi. AI-powered tools for planning, material tracking, and cost calculation.",
    images: ["https://www.constructionsaarthi.com/cs.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap"
          rel="stylesheet"
        />

        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="lazyOnload">
          {`(function (w, d, s, l, i) {
            w[l] = w[l] || []; w[l].push({
              'gtm.start':
                new Date().getTime(), event: 'gtm.js'
            }); var f = d.getElementsByTagName(s)[0],
              j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : ''; j.async = true; j.src =
                'https://www.googletagmanager.com/gtm.js?id=' + i + dl; f.parentNode.insertBefore(j, f);
          })(window, document, 'script', 'dataLayer', 'GTM-WNN7V7FS');`}
        </Script>

        {/* Meta Pixel Code */}
        <Script id="meta-pixel" strategy="lazyOnload">
          {`!function (f, b, e, v, n, t, s) {
            if (f.fbq) return; n = f.fbq = function () {
              n.callMethod ?
                n.callMethod.apply(n, arguments) : n.queue.push(arguments)
            };
            if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
            n.queue = []; t = b.createElement(e); t.async = !0;
            t.src = v; s = b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t, s)
          }(window, document, 'script',
            'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '2034371647427153');
          fbq('track', 'PageView');`}
        </Script>

        {/* Google AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8509814329378856"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WNN7V7FS"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2034371647427153&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>

        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
