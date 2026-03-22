import type { Metadata } from "next";
import GalleryGrid from "@/components/sections/GalleryGrid";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Carpentry & Renovation Gallery Sydney",
  description:
    "Browse completed carpentry and renovation projects by Shmix. Structural work, steel beams, decks, pergolas and more across Sydney.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <section className="pt-32 pb-12 bg-shmix-dark">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="w-12 h-1 bg-shmix-teal mb-6" />
          <h1 className="font-heading text-5xl md:text-7xl font-extrabold text-shmix-white">
            Our Work
          </h1>
          <p className="mt-4 text-lg text-shmix-muted">
            A selection of completed projects across Sydney
          </p>
        </div>
      </section>

      <section className="py-16 bg-shmix-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <GalleryGrid />
          <div className="mt-16 text-center">
            <p className="text-shmix-muted mb-6">Ready to start your project?</p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-shmix-teal text-shmix-black font-heading font-extrabold uppercase tracking-wider rounded hover:bg-shmix-mint transition-colors"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
