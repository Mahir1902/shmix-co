"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { BUSINESS } from "@/lib/constants";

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

export default function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/480291565_621838120604315_3953379027058387877_n.jpg"
          alt="Shmix carpentry work — structural renovation in progress"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 w-full">
        <motion.div
          variants={prefersReduced ? undefined : containerVariants}
          initial={prefersReduced ? undefined : "hidden"}
          animate={prefersReduced ? undefined : "visible"}
          className="max-w-3xl"
        >
          {/* Accent line */}
          <motion.div
            variants={itemVariants}
            className="w-12 h-1 bg-shmix-teal mb-8"
          />

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-heading font-bold text-5xl md:text-7xl lg:text-8xl text-shmix-white leading-none tracking-tight uppercase mb-6"
          >
            Built to last.
            <br />
            Crafted with care.
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="font-body text-lg md:text-xl text-shmix-muted mb-10 max-w-xl"
          >
            Sydney&apos;s trusted carpentry &amp; renovation specialists
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.div
              whileHover={prefersReduced ? {} : { scale: 1.04, y: -2 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-shmix-teal text-shmix-black font-body font-medium text-base hover:bg-shmix-mint transition-colors duration-200"
              >
                Get a Free Quote
              </Link>
            </motion.div>
            <a
              href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center px-8 py-4 border border-shmix-white/30 text-shmix-white font-body font-medium text-base hover:border-shmix-teal hover:text-shmix-teal transition-colors duration-200"
            >
              {BUSINESS.phone}
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
