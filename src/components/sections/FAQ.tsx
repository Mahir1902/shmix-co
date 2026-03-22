"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion, type Variants } from "framer-motion";
import { CaretDown } from "@phosphor-icons/react";
import { FAQS } from "@/lib/constants";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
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

const answerVariants: Variants = {
  hidden: { height: 0, opacity: 0 },
  visible: {
    height: "auto",
    opacity: 1,
    transition: { type: "spring", stiffness: 260, damping: 28 },
  },
};

const answerVariantsReduced: Variants = {
  hidden: { height: 0, opacity: 0 },
  visible: {
    height: "auto",
    opacity: 1,
    transition: { duration: 0 },
  },
};

function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      variants={itemVariants}
      className="border-b border-shmix-white/8"
    >
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between py-6 text-left group"
      >
        <span className="font-heading font-bold text-lg md:text-xl text-shmix-white uppercase tracking-tight group-hover:text-shmix-teal transition-colors duration-200 pr-6">
          {question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { type: "spring", stiffness: 300, damping: 28 }
          }
          className="text-shmix-teal flex-shrink-0"
        >
          <CaretDown size={20} weight="bold" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            variants={prefersReduced ? answerVariantsReduced : answerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="overflow-hidden"
          >
            <p className="font-body text-sm text-shmix-muted leading-relaxed pb-6">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReduced = useReducedMotion();
  const animate = prefersReduced ? "visible" : isInView ? "visible" : "hidden";

  return (
    <section ref={ref} className="bg-shmix-black py-32 px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate={animate}
          className="mb-12"
        >
          <div className="w-10 h-0.5 bg-shmix-teal mb-4" />
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-shmix-white uppercase tracking-tight">
            Frequently Asked Questions
          </h2>
        </motion.div>

        {/* Accordion */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={animate}
        >
          {FAQS.map((faq) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
