import type { Metadata } from "next";
import { FAQS } from "@/lib/constants";
import Hero from "@/components/sections/Hero";
import ServicesStrip from "@/components/sections/ServicesStrip";
import PortfolioPreview from "@/components/sections/PortfolioPreview";
import WhyShmix from "@/components/sections/WhyShmix";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import CTABanner from "@/components/sections/CTABanner";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Carpentry & Renovation Services Sydney",
  description:
    "Shmix Carpentry & Renovations — structural carpentry, steel beams, internal fit-outs, decks and pergolas in Sydney. Call 0400 519 277 for a free quote.",
  alternates: { canonical: "/" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Hero />
      <ServicesStrip />
      <PortfolioPreview />
      <WhyShmix />
      <Testimonials />
      <FAQ />
      <CTABanner />
      <Footer />
    </>
  );
}
