"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { Certificate, MapPin, SealCheck } from "@phosphor-icons/react";

const TRUST_SIGNALS = [
  {
    number: "01",
    icon: Certificate,
    title: "Licensed & Insured",
    description:
      "Fully licensed NSW builders operating with comprehensive insurance. Every job meets Australian standards and council requirements.",
  },
  {
    number: "02",
    icon: MapPin,
    title: "Local Sydney Specialists",
    description:
      "Based in Sydney and serving all surrounding areas. We respond quickly, understand local regulations, and keep projects on schedule.",
  },
  {
    number: "03",
    icon: SealCheck,
    title: "Quality Guaranteed",
    description:
      "Every job is backed by our workmanship guarantee. We don't sign off until the work meets our exacting standards — and yours.",
  },
];

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 28 },
  },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 260, damping: 28 },
  },
};

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

export default function WhyShmix() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReduced = useReducedMotion();
  const animate = prefersReduced ? "visible" : isInView ? "visible" : "hidden";

  return (
    <section ref={ref} className="bg-shmix-black py-32 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate={animate}
          className="mb-16"
        >
          <div className="w-10 h-0.5 bg-shmix-teal mb-4" />
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-shmix-white uppercase tracking-tight">
            Why Choose Shmix
          </h2>
        </motion.div>

        {/* Numbered asymmetric rows */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={animate}
          className="divide-y divide-shmix-white/5"
        >
          {TRUST_SIGNALS.map((signal) => {
            const Icon = signal.icon;
            return (
              <motion.div
                key={signal.title}
                variants={rowVariants}
                className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-6 md:gap-12 py-10 items-start"
              >
                {/* Large teal number */}
                <div className="font-heading font-bold text-6xl md:text-7xl text-shmix-teal/20 leading-none tracking-tighter select-none">
                  {signal.number}
                </div>

                {/* Content */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3 text-shmix-teal">
                    <Icon size={28} weight="regular" />
                    <h3 className="font-heading font-bold text-xl md:text-2xl text-shmix-white uppercase tracking-tight">
                      {signal.title}
                    </h3>
                  </div>
                  <p className="font-body text-sm text-shmix-muted leading-relaxed max-w-2xl">
                    {signal.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
