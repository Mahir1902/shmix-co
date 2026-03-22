import type { Metadata } from "next";
import { BUSINESS } from "@/lib/constants";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Shmix Carpentry & Renovations Sydney",
  description:
    "Meet the team behind Shmix Carpentry & Renovations. Sydney-based carpentry specialists led by Mohamed Chmait with years of residential experience.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      {/* Banner */}
      <section className="min-h-[40vh] bg-shmix-dark flex items-end pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="w-12 h-1 bg-shmix-teal mb-6" />
          <h1 className="font-heading text-5xl md:text-7xl font-extrabold text-shmix-white">
            About Shmix
          </h1>
          <p className="mt-4 text-lg text-shmix-muted max-w-2xl">
            Sydney&apos;s trusted carpentry and renovation specialists.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-shmix-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-shmix-white mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-shmix-muted leading-relaxed">
                <p>
                  Shmix Carpentry &amp; Renovations was founded by Mohamed
                  Chmait, a dedicated tradesperson who built his career on
                  Sydney&apos;s residential construction sites. From his earliest
                  days framing houses in Western Sydney to leading complex
                  renovation projects across the city, Mohamed developed a
                  reputation for precision, reliability, and genuine care for
                  his clients.
                </p>
                <p>
                  Today, Shmix takes on projects of all scales — from removing
                  a single wall to full internal renovations — always with the
                  same commitment: quality work, honest pricing, and results
                  that last.
                </p>
                <p>
                  We&apos;re based in Sydney and work across the greater
                  metropolitan area. When you call Shmix, you deal directly
                  with experienced tradespeople who take pride in what they
                  build.
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-shmix-white">
                Our Values
              </h2>
              {[
                {
                  title: "Quality Craftsmanship",
                  body: "Every joint, every fix, every finish — held to the highest standard.",
                },
                {
                  title: "Honest Pricing",
                  body: "Free quotes, no hidden costs, no surprises at completion.",
                },
                {
                  title: "Reliable Timelines",
                  body: "We show up, we communicate, and we deliver on time.",
                },
              ].map((value) => (
                <div key={value.title} className="border-l-2 border-shmix-teal pl-6">
                  <h3 className="font-heading text-xl font-bold text-shmix-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-shmix-muted">{value.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-shmix-dark border-t border-shmix-teal/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-6xl font-extrabold text-shmix-white mb-6">
            Work with us
          </h2>
          <p className="text-shmix-muted mb-8 max-w-lg mx-auto">
            Get in touch for a free, no-obligation quote on your next carpentry
            or renovation project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`}
              className="px-8 py-4 bg-shmix-teal text-shmix-black font-heading font-extrabold uppercase tracking-wider rounded hover:bg-shmix-mint transition-colors"
            >
              {BUSINESS.phone}
            </a>
            <Link
              href="/contact"
              className="px-8 py-4 border border-shmix-teal text-shmix-teal font-heading font-extrabold uppercase tracking-wider rounded hover:bg-shmix-teal hover:text-shmix-black transition-colors"
            >
              Send Enquiry
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
