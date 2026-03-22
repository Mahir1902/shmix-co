import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Internal Carpentry Sydney | Shmix",
  description:
    "Custom joinery, built-ins, skirting boards, door frames and feature walls in Sydney. Precision internal carpentry finished to the highest standard. Free quotes.",
  alternates: { canonical: "/services/internal-carpentry" },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Internal Carpentry",
  provider: {
    "@type": "LocalBusiness",
    name: BUSINESS.name,
    telephone: BUSINESS.phone,
    url: BUSINESS.url,
  },
  areaServed: "Sydney, NSW",
  description:
    "High-quality internal carpentry including custom wardrobes, built-in cabinetry, skirting boards, door frames, and feature walls — finished to perfection.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can you match existing skirting boards and architraves in an older home?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We regularly source period-matching profiles for heritage and older homes across Sydney. In cases where an exact match is unavailable, we can have profiles custom-milled to match your existing trim.",
      },
    },
    {
      "@type": "Question",
      name: "Do you supply the materials or do I need to source them?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We can supply all materials or work with materials you have already chosen — whichever suits your project. We use quality-graded timber, MDF, and plywood from reputable suppliers.",
      },
    },
    {
      "@type": "Question",
      name: "Can you build custom built-in wardrobes and cabinetry?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. Custom built-ins are a core part of our internal carpentry offering. We design and build to your exact measurements and specifications, making use of every centimetre of available space.",
      },
    },
  ],
};

const processSteps = [
  {
    step: "01",
    title: "Measure & Plan",
    description:
      "We take precise measurements and discuss finishes, materials, and functional requirements with you.",
  },
  {
    step: "02",
    title: "Material Selection",
    description:
      "We help you choose the right timber, board, or veneer for the look, durability, and budget you are working with.",
  },
  {
    step: "03",
    title: "Installation",
    description:
      "Joinery and fit-out work is carried out with attention to detail — tight joints, level lines, and clean reveals.",
  },
  {
    step: "04",
    title: "Finish & Handover",
    description:
      "We sand, fill, and prepare all surfaces for painting or coating, leaving a clean workspace ready for the next trade.",
  },
];

const included = [
  "Custom built-in wardrobes and bedroom cabinetry",
  "Entertainment units and study nooks",
  "Skirting boards, architraves, and cornice installation",
  "Door frame installation and adjustment",
  "Feature wall panelling — shiplap, VJ, batten and board",
  "Window sills, reveals, and internal trim work",
];

export default function InternalCarpentryPage() {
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
            Internal Carpentry
            <br />
            <span className="text-shmix-teal">Sydney</span>
          </h1>
          <p className="mt-4 text-lg text-shmix-muted max-w-2xl leading-relaxed">
            Custom joinery, built-in cabinetry, and precision internal fit-outs
            — crafted to complement your home and stand the test of time.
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
                  Craftsmanship That Shows in Every Detail
                </h2>
                <p className="text-shmix-muted leading-relaxed">
                  Internal carpentry is where the character of a renovation
                  comes to life. From the clean lines of a built-in wardrobe
                  to the satisfying weight of a well-fitted door frame, the
                  quality of internal carpentry is immediately visible and felt
                  every day.
                </p>
                <p className="text-shmix-muted leading-relaxed mt-4">
                  Shmix brings the same level of care to internal fit-outs
                  that we apply to structural work. We do not rush, we do not
                  cut corners, and we take pride in the finished result. Whether
                  you are renovating a single room or fitting out an entire
                  home, we deliver internal carpentry that holds up to daily use
                  and looks exceptional.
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
                  Why Choose Shmix for Internal Fit-Outs
                </h2>
                <p className="text-shmix-muted leading-relaxed">
                  We have fitted out everything from compact Sydney apartments
                  to large family homes. Our carpenters understand the
                  difference between acceptable and excellent — and we always
                  aim for excellent. We measure twice, plan carefully, and
                  execute with the precision that internal joinery demands.
                </p>
                <p className="text-shmix-muted leading-relaxed mt-4">
                  We regularly work alongside painters, plasterers, and tilers
                  and understand how to sequence our work so other trades can
                  follow on smoothly. This makes us a reliable choice for
                  builders and project managers who need a carpenter they can
                  count on to keep to the program.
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
                  Contact us for an obligation-free assessment of your internal
                  carpentry needs.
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
