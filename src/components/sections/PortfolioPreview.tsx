"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView, useReducedMotion, type Variants } from "framer-motion";

const WORK_PHOTOS = [
  {
    src: "/assets/472969532_595899496531511_4539426156436695917_n.jpg",
    alt: "Carpentry work — structural renovation",
  },
  {
    src: "/assets/473008957_595900379864756_1888820688140257331_n.jpg",
    alt: "Carpentry work — internal fit-out",
  },
  {
    src: "/assets/480109827_620643100723817_947762942015524568_n.jpg",
    alt: "Carpentry work — renovation detail",
  },
  {
    src: "/assets/480246367_620643144057146_6937779310891943697_n.jpg",
    alt: "Carpentry work — custom joinery",
  },
  {
    src: "/assets/480842609_625185410269586_3949053657288537270_n.jpg",
    alt: "Carpentry work — deck installation",
  },
  {
    src: "/assets/481081154_632583552863105_62916018521575414_n.jpg",
    alt: "Carpentry work — pergola build",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 220, damping: 26 },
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

const galleryLinkVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { type: "spring", stiffness: 260, damping: 28, delay: 0.5 },
  },
};

export default function PortfolioPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReduced = useReducedMotion();
  const animate = prefersReduced ? "visible" : isInView ? "visible" : "hidden";

  return (
    <section ref={ref} className="bg-shmix-dark py-32 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate={animate}
          className="mb-12"
        >
          <div className="w-10 h-0.5 bg-shmix-teal mb-4" />
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-shmix-white uppercase tracking-tight">
            Our Work
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={animate}
          className="grid grid-cols-2 md:grid-cols-3 gap-3"
        >
          {WORK_PHOTOS.map((photo, index) => (
            <motion.div
              key={photo.src}
              variants={itemVariants}
              className="group relative overflow-hidden bg-shmix-black aspect-square"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 33vw"
                priority={index === 0}
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-shmix-teal/80 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center">
                <span className="font-body text-shmix-black font-medium text-sm">
                  View work
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Gallery link */}
        <motion.div
          variants={galleryLinkVariants}
          initial="hidden"
          animate={animate}
          className="mt-10 text-right"
        >
          <Link
            href="/gallery"
            className="font-body text-sm text-shmix-teal hover:text-shmix-mint transition-colors duration-200"
          >
            See Full Gallery &rarr;
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
