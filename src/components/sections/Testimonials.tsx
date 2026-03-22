"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, type Variants } from "framer-motion";

const TESTIMONIALS = [
  {
    name: "Marcus Veliaj",
    location: "Baulkham Hills",
    quote:
      "The team transformed our dated living room by removing two walls and installing a steel beam. Couldn't believe how clean and fast the job was.",
  },
  {
    name: "Diane Roussos",
    location: "Penrith",
    quote:
      "Our new deck is absolutely beautiful. Mohamed and the crew were professional, on time, and the timber work is flawless.",
  },
  {
    name: "Tim Kalogeropoulos",
    location: "Parramatta",
    quote:
      "We needed a custom built-in wardrobe and got exactly what we wanted. Exceptional attention to detail.",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 28 },
  },
};

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 28 },
  },
};

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReduced = useReducedMotion();
  const animate = prefersReduced ? "visible" : isInView ? "visible" : "hidden";

  const [featured, ...supporting] = TESTIMONIALS;

  return (
    <section ref={ref} className="bg-shmix-dark py-32 px-6 lg:px-8">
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
            What Our Clients Say
          </h2>
        </motion.div>

        {/* Asymmetric layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={animate}
          className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8"
        >
          {/* Featured testimonial */}
          <motion.div
            variants={itemVariants}
            className="relative border-l-2 border-shmix-teal pl-8 py-4"
          >
            <div className="font-heading text-7xl md:text-8xl leading-none text-shmix-teal/20 font-bold select-none mb-4">
              &ldquo;
            </div>
            <blockquote className="font-body text-lg md:text-xl text-shmix-white/90 leading-relaxed mb-8">
              {featured.quote}
            </blockquote>
            <div>
              <p className="font-heading font-bold text-base text-shmix-white uppercase tracking-tight">
                {featured.name}
              </p>
              <p className="font-body text-xs text-shmix-muted mt-1">
                {featured.location}
              </p>
            </div>
          </motion.div>

          {/* Supporting testimonials */}
          <div className="flex flex-col gap-6">
            {supporting.map((t) => (
              <motion.div
                key={t.name}
                variants={itemVariants}
                className="relative border-l border-shmix-white/10 pl-6 py-2"
              >
                <blockquote className="font-body text-sm text-shmix-muted leading-relaxed mb-4">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div>
                  <p className="font-heading font-bold text-sm text-shmix-white uppercase tracking-tight">
                    {t.name}
                  </p>
                  <p className="font-body text-xs text-shmix-muted mt-1">
                    {t.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
