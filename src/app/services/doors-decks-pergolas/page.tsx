import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Decks, Pergolas & Doors Sydney | Shmix",
  description:
    "Custom timber decks, pergolas and door installation in Sydney. Outdoor carpentry built to handle Australian conditions. Licensed and insured. Free quotes.",
  alternates: { canonical: "/services/doors-decks-pergolas" },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Doors, Decks & Pergolas",
  provider: {
    "@type": "LocalBusiness",
    name: BUSINESS.name,
    telephone: BUSINESS.phone,
    url: BUSINESS.url,
  },
  areaServed: "Sydney, NSW",
  description:
    "Custom timber decks, pergolas, and door installations that blend seamlessly with your home. Built to handle Australian conditions and enhance your outdoor living.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do I need council approval to build a deck or pergola in Sydney?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on the size and height. Many decks and pergolas under 25 square metres and within specific height limits qualify as exempt development in NSW, requiring no approval. Larger structures typically require a Complying Development Certificate or Development Application. We can guide you on what applies to your project.",
      },
    },
    {
      "@type": "Question",
      name: "What timber do you use for decks?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We typically use hardwood species such as Spotted Gum, Blackbutt, or Merbau for their durability and appearance in the Australian climate. We can also work with treated pine for more budget-conscious projects, or composite decking if you prefer a low-maintenance alternative.",
      },
    },
    {
      "@type": "Question",
      name: "Can you install new doors in an existing frame?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We can hang new doors into existing frames, replace frames and doors together, or source and install complete door sets. We work with standard and custom-sized openings and ensure all hardware aligns and operates smoothly.",
      },
    },
  ],
};

const processSteps = [
  {
    step: "01",
    title: "Design & Quote",
    description:
      "We visit your site, discuss your vision, and provide a detailed quote covering materials, dimensions, and timeframes.",
  },
  {
    step: "02",
    title: "Approvals",
    description:
      "Where required, we advise on the approval pathway and ensure the project scope meets local council requirements.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Decks, pergolas, and door installations are built to specification using quality materials suited to Sydney's climate.",
  },
  {
    step: "04",
    title: "Handover",
    description:
      "We clean up thoroughly and walk you through the finished work, including any maintenance recommendations.",
  },
];

const included = [
  "Custom hardwood and treated pine decking",
  "Deck framing, bearers, and stumps",
  "Pergola construction with post, beam, and rafter framing",
  "Louvred, gabled, and flat-roof pergola designs",
  "Internal and external door installation",
  "Bi-fold, sliding, and hinged door fitting",
  "Handrails, balustrades, and step construction",
  "Privacy screens and feature lattice panels",
];

export default function DecksPergolasDoorPage() {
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
            Decks, Pergolas
            <br />
            <span className="text-shmix-teal">& Doors Sydney</span>
          </h1>
          <p className="mt-4 text-lg text-shmix-muted max-w-2xl leading-relaxed">
            Extend your living space outdoors. Timber decks, pergolas, and
            door installations built to complement your home and handle
            Australian conditions.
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
                  Outdoor Carpentry Built for Sydney
                </h2>
                <p className="text-shmix-muted leading-relaxed">
                  A well-built deck or pergola adds usable square metres to your
                  home, creates an inviting outdoor entertaining area, and adds
                  genuine value to your property. But outdoor carpentry has to
                  withstand intense UV, heavy rain, and heat cycling — which
                  means material selection and construction quality matter
                  enormously.
                </p>
                <p className="text-shmix-muted leading-relaxed mt-4">
                  At Shmix, we build outdoor structures that are designed to
                  last. We select timber species appropriate for the exposure,
                  use correctly rated fixings, and size structural members to
                  handle the loads. Whether it is a ground-level deck, a
                  raised entertaining platform, or a full pergola with a roofed
                  structure, we approach every project with the same
                  craftsmanship that goes into our structural work.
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
                  Why Choose Shmix for Outdoor Carpentry
                </h2>
                <p className="text-shmix-muted leading-relaxed">
                  We have built decks and pergolas across Sydney — from inner-city
                  terrace backyards to large suburban blocks in the Hills District
                  and Northern Beaches. We understand the local council rules,
                  know which timber species perform best in each exposure
                  condition, and work efficiently to minimise disruption to your
                  household.
                </p>
                <p className="text-shmix-muted leading-relaxed mt-4">
                  For door installations, precision is everything — a poorly hung
                  door binds, rattles, and lets in draughts. Our carpenters take
                  the time to get doors plumb and level, adjust hinges and locks
                  properly, and ensure the finished result operates as it should
                  for years to come.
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
                  Contact us for an obligation-free assessment of your deck,
                  pergola, or door project.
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
                      href: "/services/structural-carpentry",
                      label: "Structural Carpentry",
                    },
                    {
                      href: "/services/steel-beams-installation",
                      label: "Steel Beam Installation",
                    },
                    {
                      href: "/services/internal-carpentry",
                      label: "Internal Carpentry",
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
