import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Steel Beam Installation Sydney | Shmix",
  description:
    "Professional steel beam installation in Sydney. Open up your floor plan safely with engineer-coordinated RSJ and LVL beam work. Free quotes available.",
  alternates: { canonical: "/services/steel-beams-installation" },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Steel Beams Installation",
  provider: {
    "@type": "LocalBusiness",
    name: BUSINESS.name,
    telephone: BUSINESS.phone,
    url: BUSINESS.url,
  },
  areaServed: "Sydney, NSW",
  description:
    "Transform your home by removing walls and installing structural steel beams. We coordinate with engineers, manage approvals, and deliver clean, safe results.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do I need a structural engineer for steel beam installation?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Any structural steel beam installation in NSW requires engineer-certified drawings to confirm the beam specification, connection details, and load path. We coordinate directly with your engineer or can recommend one we work with regularly.",
      },
    },
    {
      "@type": "Question",
      name: "How long does a steel beam installation take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most residential steel beam installations are completed in one to three days, depending on access, beam size, and the extent of temporary support work required. We give you a clear timeline before work begins.",
      },
    },
    {
      "@type": "Question",
      name: "What type of steel beams do you install?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We install RSJ (rolled steel joist) beams, universal beam sections (I-beams), and can work alongside suppliers for custom-cut steel. The specification is always determined by a structural engineer to suit your project's load requirements.",
      },
    },
  ],
};

const processSteps = [
  {
    step: "01",
    title: "Site Assessment",
    description:
      "We assess the existing structure, identify the load path, and determine what temporary supports are needed during installation.",
  },
  {
    step: "02",
    title: "Engineer Coordination",
    description:
      "We work with your structural engineer to confirm beam sizing, end-bearing details, and connection methods.",
  },
  {
    step: "03",
    title: "Wall Removal & Installation",
    description:
      "Temporary supports go up, the wall is carefully removed, and the beam is craned or manually positioned and secured.",
  },
  {
    step: "04",
    title: "Finish & Sign Off",
    description:
      "We patch and make good all surrounding surfaces, then sign off with your engineer to close out the structural works.",
  },
];

const included = [
  "Structural steel RSJ and universal beam installation",
  "Temporary propping and load transfer during demolition",
  "Wall removal and debris disposal",
  "Steel beam sizing coordination with structural engineers",
  "End-bearing plates and connection hardware",
  "Patching and plasterboard make-good after installation",
];

export default function SteelBeamsInstallationPage() {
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
            Steel Beam
            <br />
            <span className="text-shmix-teal">Installation Sydney</span>
          </h1>
          <p className="mt-4 text-lg text-shmix-muted max-w-2xl leading-relaxed">
            Open up your living space with confidence. We manage the full
            process — from engineer coordination to clean, safe beam
            installation.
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
                  Open-Plan Living, Done Safely
                </h2>
                <p className="text-shmix-muted leading-relaxed">
                  Steel beam installation is one of the most impactful
                  renovations you can undertake — removing a wall to create an
                  open-plan kitchen, living, or dining area instantly transforms
                  how a home feels. But it is also one of the most technically
                  demanding, which is why it demands experienced carpenters and
                  proper engineering oversight.
                </p>
                <p className="text-shmix-muted leading-relaxed mt-4">
                  At Shmix, we manage the process from start to finish. We
                  coordinate with structural engineers to specify the correct
                  beam, handle all temporary propping during demolition, install
                  the steel safely, and make good the surrounding structure
                  before handing over to other trades.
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
                  Why Choose Shmix for Steel Beam Work
                </h2>
                <p className="text-shmix-muted leading-relaxed">
                  Steel beam installation involves working within tight
                  tolerances under live loads. Our team has the experience and
                  the right equipment to manage temporary propping correctly,
                  preventing damage to the surrounding structure. We
                  communicate clearly at every stage and do not start
                  demolition until all supports are verified and in place.
                </p>
                <p className="text-shmix-muted leading-relaxed mt-4">
                  We regularly work alongside Sydney architects and designers
                  who specify open-plan configurations in their briefs. Our
                  proven process keeps projects on schedule and on budget.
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
                  Contact us for an obligation-free assessment of your steel
                  beam project.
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
