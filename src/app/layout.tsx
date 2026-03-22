import type { Metadata } from "next";
import { Barlow_Condensed, DM_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { BUSINESS, SITE_URL } from "@/lib/constants";
import Navbar from "@/components/Navbar";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Shmix Carpentry & Renovations | Sydney",
    template: "%s | Shmix Carpentry & Renovations",
  },
  description:
    "Sydney's trusted carpentry and renovation specialists. Structural carpentry, steel beams, internal fit-outs, decks and pergolas. Call 0400 519 277 for a free quote.",
  keywords: [
    "carpentry Sydney",
    "renovations Sydney",
    "structural carpentry",
    "steel beams installation",
    "decks and pergolas Sydney",
    "internal carpentry",
  ],
  authors: [{ name: "Shmix Carpentry & Renovations" }],
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: SITE_URL,
    siteName: BUSINESS.name,
    title: "Shmix Carpentry & Renovations | Sydney",
    description:
      "Sydney's trusted carpentry and renovation specialists. Structural carpentry, steel beams, internal fit-outs, decks and pergolas.",
    images: [
      {
        url: "/assets/Logo.jpg",
        width: 1200,
        height: 630,
        alt: "Shmix Carpentry & Renovations Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shmix Carpentry & Renovations | Sydney",
    description:
      "Sydney's trusted carpentry and renovation specialists. Call 0400 519 277 for a free quote.",
    images: ["/assets/Logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: BUSINESS.name,
  description: BUSINESS.description,
  url: SITE_URL,
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  image: `${SITE_URL}/assets/Logo.jpg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: BUSINESS.address.locality,
    addressRegion: BUSINESS.address.region,
    addressCountry: BUSINESS.address.country,
  },
  areaServed: {
    "@type": "City",
    name: "Sydney",
  },
  priceRange: "$$",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "17:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
      </head>
      <body className="bg-shmix-black text-shmix-white min-h-screen">
        <Navbar />
        <main>{children}</main>
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="69c046e7648964491e966dd4"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
