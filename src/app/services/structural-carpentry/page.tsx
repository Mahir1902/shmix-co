import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Structural Carpentry Sydney | Shmix",
  description:
    "Expert structural carpentry in Sydney — load-bearing frames, wall removal, room framing and structural repairs. Licensed, insured. Call for a free quote.",
  alternates: { canonical: "/services/structural-carpentry" },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Structural Carpentry",
  provider: {
    "@type": "LocalBusiness",
    name: BUSINESS.name,
    telephone: BUSINESS.phone,
    url: BUSINESS.url,
  },
  areaServed: "Sydney, NSW",
  description:
    "From wall removal to new room framing, our structural carpentry work forms the backbone of any renovation. We handle load calculations, council compliance, and flawless execution.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do I need council approval to remove a load-bearing wall?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In most cases, yes. Removing a load-bearing wall in NSW typically requires a Development Application (DA) or a Complying Development Certificate (CDC). We guide you through the process and work with your engineer to ensure everything is code-compliant.",
      },
    },
    {
      "@type": "Question",
      name: "How do you determine if a wall is load-bearing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We assess the structure based on the building plans, wall position relative to the roof and floor framing, and in some cases a site visit with a structural engineer. We never assume — we verify before any work begins.",
      },
    },
    {
      "@type": "Question",
      name: "What is included in a structural carpentry quote?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our quote covers the full scope of structural work — demolition, framing, temporary support structures, material supply, and finishing. We outline every line item so there are no surprises.",
      },
    },
  ],
};

const processSteps = [
  {
    step: "01",
    title: "Assessment",
    description:
      "We inspect the site, review building plans, and identify structural requirements before any work begins.",
  },
  {
    step: "02",
    title: "Design & Approvals",
    description:
      "We coordinate with structural engineers and, where required, assist with council approval documentation.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Our carpenters execute the structural work with precision — framing, load redistribution, and material installation.",
  },
  {
    step: "04",
    title: "Inspect & Sign Off",
    description:
      "Final inspection confirms all work meets NSW building standards and your project is safe to proceed.",
  },
];

const included = [
  "Timber and engineered frame construction",
  "Load-bearing wall removal and support",
  "Structural wall framing for extensions and additions",
  "Subfloor and floor joist repairs",
  "Roof framing and rafter work",
  "Fire and termite-resistant framing where specified",
];

export default function StructuralCarpentryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Banner */}
      <section className="min-h-[40vh] bg-shmix-dark flex items-end pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="w-12 h-1 bg-shmix-teal mb-6" />
          <Link
            href="/services"
            className="text-sm text-shmix-muted hover:text-shmix-teal mb-4 inline-block transition-colors duration-200"
          >
            ← All Services
          </Link>
          <h1 className="font-heading text-5xl md:text-7xl font-extrabold text-shmix-white uppercase tracking-tight">
            Structural Carpentry
            <br />
            <span className="text-shmix-teal">Sydney</span>
          </h1>
          <p className="mt-4 text-lg text-shmix-muted max-w-2xl leading-relaxed">
            Load-bearing frames, wall removal, and structural repairs done
            right — by licensed carpenters who know the work inside out.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-20 bg-shmix-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Main content — 2 cols */}
            <div className="lg:col-span-2 space-y-14">
              {/* Description */}
              <div>
                <h2 className="font-heading text-2xl font-bold text-shmix-white uppercase tracking-tight mb-4">
                  The Backbone of Every Renovation
                </h2>
                <p className="text-shmix-muted leading-relaxed">
                  Structural carpentry is the foundation on which every other
                  trade builds. At Shmix, we approach structural work with a
                  methodical, no-shortcuts mindset. From framing new rooms to
                  safely removing walls and redistributing loads, our team
                  handles every structural challenge with precision and full
                  compliance with NSW building codes.
                </p>
                <p className="text-shmix-muted leading-relaxed mt-4">
                  Whether you are opening up a floor plan, building an
                  extension, or repairing storm-damaged framing, our structural
                  carpenters deliver work that is built to last.
                </p>
              </div>

              {/* What's included */}
              <div>
                <h2 className="font-heading text-2xl font-bold text-shmix-white uppercase tracking-tight mb-6">
                  What&apos;s Included
                </h2>
                <ul className="space-y-3">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-shmix-teal shrink-0" />
                      <span className="text-shmix-muted text-sm leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Why Shmix */}
              <div>
                <h2 className="font-heading text-2xl font-bold text-shmix-white uppercase tracking-tight mb-4">
                  Why Choose Shmix for Structural Work
                </h2>
                <p className="text-shmix-muted leading-relaxed">
                  Structural mistakes are costly and dangerous. Our carpenters
                  have years of experience across residential and light
                  commercial projects in Sydney. We work closely with structural
                  engineers to validate load paths, use quality-graded timber and
                  connectors, and keep your project on schedule without cutting
                  corners.
                </p>
                <p className="text-shmix-muted leading-relaxed mt-4">
                  We are fully licensed under the NSW Home Building Act and carry
                  public liability and workers compensation insurance, giving you
                  peace of mind at every stage.
                </p>
              </div>

              {/* Process */}
              <div>
                <h2 className="font-heading text-2xl font-bold text-shmix-white uppercase tracking-tight mb-8">
                  Our Process
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {processSteps.map((s) => (
                    <div
                      key={s.step}
                      className="bg-shmix-dark border border-white/5 rounded p-6"
                    >
                      <div className="font-heading text-4xl font-extrabold text-shmix-teal/30 mb-2">
                        {s.step}
                      </div>
                      <h3 className="font-heading text-lg font-bold text-shmix-white mb-2 uppercase">
                        {s.title}
                      </h3>
                      <p className="text-sm text-shmix-muted leading-relaxed">
                        {s.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              <div>
                <h2 className="font-heading text-2xl font-bold text-shmix-white uppercase tracking-tight mb-8">
                  Common Questions
                </h2>
                <div className="space-y-6">
                  {faqJsonLd.mainEntity.map((faq) => (
                    <div key={faq.name} className="border-b border-white/5 pb-6">
                      <h3 className="font-heading text-base font-bold text-shmix-white mb-2">
                        {faq.name}
                      </h3>
                      <p className="text-sm text-shmix-muted leading-relaxed">
                        {faq.acceptedAnswer.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-shmix-dark border border-shmix-teal/20 rounded p-8 sticky top-24">
                <h3 className="font-heading text-xl font-bold text-shmix-white mb-2 uppercase">
                  Get a Free Quote
                </h3>
                <p className="text-sm text-shmix-muted mb-6 leading-relaxed">
                  Contact us today for an obligation-free assessment of your
                  structural carpentry project.
                </p>
                <a
                  href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`}
                  className="block w-full py-3 bg-shmix-teal text-shmix-black font-heading font-bold text-center rounded mb-3 hover:bg-shmix-mint transition-colors duration-200 text-sm uppercase tracking-wide"
                >
                  {BUSINESS.phone}
                </a>
                <Link
                  href="/contact"
                  className="block w-full py-3 border border-shmix-teal text-shmix-teal font-heading font-bold text-center rounded hover:bg-shmix-teal hover:text-shmix-black transition-colors duration-200 text-sm uppercase tracking-wide"
                >
                  Send Enquiry
                </Link>

                <div className="mt-8 pt-6 border-t border-white/5 space-y-3">
                  <p className="text-xs text-shmix-muted font-heading uppercase tracking-wide">
                    Other Services
                  </p>
                  {[
                    {
                      href: "/services/steel-beams-installation",
                      label: "Steel Beam Installation",
                    },
                    {
                      href: "/services/internal-carpentry",
                      label: "Internal Carpentry",
                    },
                    {
                      href: "/services/doors-decks-pergolas",
                      label: "Doors, Decks & Pergolas",
                    },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block text-sm text-shmix-muted hover:text-shmix-teal transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
