"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import {
  Columns,
  Wrench,
  HouseSimple,
  Tree,
} from "@phosphor-icons/react";
import { SERVICES } from "@/lib/constants";

const iconMap: Record<string, React.ReactNode> = {
  Wall: <Columns size={28} weight="regular" />,
  Wrench: <Wrench size={28} weight="regular" />,
  House: <HouseSimple size={28} weight="regular" />,
  TreeEvergreen: <Tree size={28} weight="regular" />,
};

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

export default function ServicesStrip() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReduced = useReducedMotion();
  const animate = prefersReduced ? "visible" : isInView ? "visible" : "hidden";

  return (
    <section ref={ref} className="bg-shmix-black py-32 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={animate}
        >
          <motion.div variants={itemVariants} className="mb-12">
            <div className="w-10 h-0.5 bg-shmix-teal mb-4" />
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-shmix-white uppercase tracking-tight">
              What We Do
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {SERVICES.map((service) => (
              <motion.div
                key={service.slug}
                variants={itemVariants}
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="group relative bg-shmix-dark border border-shmix-white/5 p-10 cursor-default"
              >
                {/* Teal left border on hover */}
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-shmix-teal opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

                <div className="text-shmix-teal mb-4">
                  {iconMap[service.icon]}
                </div>

                <h3 className="font-heading font-bold text-2xl text-shmix-white uppercase tracking-tight mb-3">
                  {service.name}
                </h3>

                <p className="font-body text-sm text-shmix-muted leading-relaxed mb-6">
                  {service.shortDescription}
                </p>

                <Link
                  href={`/services/${service.slug}`}
                  className="font-body text-sm text-shmix-teal hover:text-shmix-mint transition-colors duration-200"
                >
                  Learn more &rarr;
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
