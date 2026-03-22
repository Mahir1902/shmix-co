"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRef } from "react";

const GALLERY_IMAGES = [
  "472969532_595899496531511_4539426156436695917_n.jpg",
  "473008957_595900379864756_1888820688140257331_n.jpg",
  "473223652_595900413198086_3494277915846017342_n.jpg",
  "474885931_604903438964450_29200938579359653_n.jpg",
  "479695930_620643224057138_5752767690264441794_n.jpg",
  "480109827_620643100723817_947762942015524568_n.jpg",
  "480246367_620643144057146_6937779310891943697_n.jpg",
  "480291565_621838120604315_3953379027058387877_n.jpg",
  "480497406_621838123937648_6619257920610064196_n.jpg",
  "480717004_621838100604317_903956751980121279_n.jpg",
  "480842609_625185410269586_3949053657288537270_n.jpg",
  "481081154_632583552863105_62916018521575414_n.jpg",
  "481516656_632583839529743_6176802594431152608_n.jpg",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function GalleryGrid() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={ref}
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
    >
      {GALLERY_IMAGES.map((filename, index) => (
        <motion.div
          key={filename}
          className="relative aspect-square overflow-hidden rounded group"
          variants={itemVariants}
        >
          <Image
            src={`/assets/${filename}`}
            alt={`Carpentry work by Shmix — project ${index + 1}`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          {/* Teal hover overlay */}
          <div className="absolute inset-0 bg-shmix-teal/0 group-hover:bg-shmix-teal/20 transition-colors duration-300" />
        </motion.div>
      ))}
    </motion.div>
  );
}
