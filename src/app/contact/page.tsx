import type { Metadata } from "next";
import { BUSINESS } from "@/lib/constants";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact Shmix Carpentry & Renovations Sydney",
  description:
    "Get a free quote from Shmix Carpentry & Renovations. Call 0400 519 277 or send an enquiry online. Sydney's trusted carpentry specialists.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="min-h-[40vh] bg-shmix-dark flex items-end pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="w-12 h-1 bg-shmix-teal mb-6" />
          <h1 className="font-heading text-5xl md:text-7xl font-extrabold text-shmix-white">
            Get a Quote
          </h1>
          <p className="mt-4 text-lg text-shmix-muted max-w-2xl">
            Free, no-obligation quotes for all carpentry and renovation work.
          </p>
        </div>
      </section>

      <section className="py-20 bg-shmix-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact info */}
            <div>
              <h2 className="font-heading text-3xl font-extrabold text-shmix-white mb-8">
                Contact Details
              </h2>
              <div className="space-y-6">
                <div className="border-l-2 border-shmix-teal pl-6">
                  <p className="text-sm text-shmix-muted uppercase tracking-widest mb-1">
                    Phone
                  </p>
                  <a
                    href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`}
                    className="text-2xl font-heading font-bold text-shmix-white hover:text-shmix-teal transition-colors"
                  >
                    {BUSINESS.phone}
                  </a>
                </div>
                <div className="border-l-2 border-shmix-teal pl-6">
                  <p className="text-sm text-shmix-muted uppercase tracking-widest mb-1">
                    Email
                  </p>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="text-xl font-heading font-bold text-shmix-white hover:text-shmix-teal transition-colors"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
                <div className="border-l-2 border-shmix-teal pl-6">
                  <p className="text-sm text-shmix-muted uppercase tracking-widest mb-1">
                    Location
                  </p>
                  <p className="text-xl font-heading font-bold text-shmix-white">
                    Sydney, NSW
                  </p>
                </div>
              </div>
              <div className="mt-12 p-6 bg-shmix-dark rounded border border-shmix-teal/10">
                <p className="text-shmix-muted text-sm leading-relaxed">
                  We typically respond to enquiries within 24 hours. For urgent
                  matters, please call directly on{" "}
                  <strong className="text-shmix-white">{BUSINESS.phone}</strong>.
                </p>
              </div>
            </div>

            {/* Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
