"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { Phone, EnvelopeSimple } from "@phosphor-icons/react";
import { BUSINESS } from "@/lib/constants";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 28 },
  },
};

export default function CTABanner() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReduced = useReducedMotion();
  const animate = prefersReduced ? "visible" : isInView ? "visible" : "hidden";

  return (
    <section
      ref={ref}
      className="relative bg-shmix-dark overflow-hidden border-t-2 border-shmix-teal/30 py-32 px-6 lg:px-8"
    >
      {/* Subtle teal gradient along top edge */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-shmix-teal/50 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={animate}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left: Headline + CTA */}
          <div className="flex flex-col gap-8">
            <motion.div variants={itemVariants}>
              <div className="w-10 h-0.5 bg-shmix-teal mb-6" />
              <h2 className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl text-shmix-white uppercase tracking-tight leading-none">
                Ready to transform
                <br />
                your space?
              </h2>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="font-body text-base text-shmix-muted max-w-md"
            >
              Get in touch for a free, no-obligation quote. We&apos;ll assess
              your project on-site and give you a realistic timeline and price.
            </motion.p>

            <motion.div variants={itemVariants}>
              <motion.div
                whileHover={prefersReduced ? {} : { scale: 1.04, y: -2 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="inline-block"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-10 py-5 bg-shmix-teal text-shmix-black font-body font-medium text-base hover:bg-shmix-mint transition-colors duration-200"
                >
                  Get a Free Quote Today
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Right: Contact details */}
          <motion.div
            variants={itemVariants}
            className="border-l-2 border-shmix-teal/40 pl-10 flex flex-col gap-6"
          >
            <a
              href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`}
              className="group flex items-start gap-4"
            >
              <Phone
                size={20}
                className="text-shmix-teal mt-0.5 flex-shrink-0"
                weight="regular"
              />
              <div>
                <p className="font-heading text-xs uppercase tracking-widest text-shmix-muted mb-1">
                  Phone
                </p>
                <p className="font-body text-lg text-shmix-white group-hover:text-shmix-teal transition-colors duration-200">
                  {BUSINESS.phone}
                </p>
              </div>
            </a>

            <a
              href={`mailto:${BUSINESS.email}`}
              className="group flex items-start gap-4"
            >
              <EnvelopeSimple
                size={20}
                className="text-shmix-teal mt-0.5 flex-shrink-0"
                weight="regular"
              />
              <div>
                <p className="font-heading text-xs uppercase tracking-widest text-shmix-muted mb-1">
                  Email
                </p>
                <p className="font-body text-base text-shmix-white group-hover:text-shmix-teal transition-colors duration-200 break-all">
                  {BUSINESS.email}
                </p>
              </div>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
