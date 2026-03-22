import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES, FAQS, BUSINESS } from "@/lib/constants";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Carpentry & Renovation Services | Shmix",
  description:
    "Expert carpentry and renovation services across Sydney — structural carpentry, steel beam installation, internal joinery, decks and pergolas. Free quotes available.",
  alternates: { canonical: "/services" },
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

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Page header */}
      <section className="min-h-[40vh] bg-shmix-dark flex items-end pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="w-12 h-1 bg-shmix-teal mb-6" />
          <h1 className="font-heading text-5xl md:text-7xl font-extrabold text-shmix-white uppercase tracking-tight">
            Our Services
          </h1>
          <p className="mt-4 text-lg text-shmix-muted max-w-2xl leading-relaxed">
            {BUSINESS.name} delivers high-quality carpentry and renovation across
            Sydney. Whether you need structural work, custom joinery, or an
            outdoor living upgrade — we have the skills and experience to do it
            right.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20 bg-shmix-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <div
                key={service.slug}
                className="bg-shmix-dark border border-white/5 rounded p-8 flex flex-col gap-4 hover:border-shmix-teal/30 transition-colors duration-300"
              >
                <div className="w-8 h-0.5 bg-shmix-teal" />
                <h2 className="font-heading text-2xl font-bold text-shmix-white uppercase tracking-tight">
                  {service.name}
                </h2>
                <p className="text-shmix-muted text-sm leading-relaxed flex-1">
                  {service.description}
                </p>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-heading font-bold text-shmix-teal hover:text-shmix-mint transition-colors duration-200 uppercase tracking-wide"
                >
                  Learn more
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ section */}
      <section className="py-20 bg-shmix-dark border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="w-8 h-0.5 bg-shmix-teal mb-6" />
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-shmix-white uppercase tracking-tight mb-12">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl">
            {FAQS.map((faq) => (
              <div key={faq.question} className="space-y-2">
                <h3 className="font-heading text-lg font-bold text-shmix-white">
                  {faq.question}
                </h3>
                <p className="text-sm text-shmix-muted leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-shmix-black border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-shmix-muted text-sm mb-6">
            Not sure which service you need? We can help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`}
              className="inline-block px-8 py-3 bg-shmix-teal text-shmix-black font-heading font-bold text-sm uppercase tracking-wide rounded hover:bg-shmix-mint transition-colors duration-200"
            >
              {BUSINESS.phone}
            </a>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 border border-shmix-teal text-shmix-teal font-heading font-bold text-sm uppercase tracking-wide rounded hover:bg-shmix-teal hover:text-shmix-black transition-colors duration-200"
            >
              Send an Enquiry
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
