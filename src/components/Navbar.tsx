"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { List, X } from "@phosphor-icons/react";
import { NAV_LINKS } from "@/lib/constants";
import Image from "next/image";

const panelVariants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: { type: "spring" as const, stiffness: 300, damping: 30 },
  },
  exit: {
    x: "100%",
    transition: { type: "spring" as const, stiffness: 300, damping: 30 },
  },
};

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { x: 20, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: "spring" as const, stiffness: 280, damping: 24 },
  },
};

const ctaVariants = {
  hidden: { x: 20, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: "spring" as const, stiffness: 280, damping: 24, delay: 0.4 },
  },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  const close = () => setMobileOpen(false);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-none"
        animate={{
          backgroundColor: scrolled ? "rgba(10,10,10,0.95)" : "rgba(0,0,0,0)",
          backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
          borderBottomColor: scrolled ? "rgba(61,191,176,0.15)" : "rgba(0,0,0,0)",
          borderBottomWidth: "1px",
          borderBottomStyle: "solid",
        }}
        transition={{ duration: 0.3 }}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8 py-10 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-tight">
            <Image
              src="/assets/logo-transparent.png"
              alt="Shmix Carpentry & Renovations"
              width={160}
              height={48}
              className="h-20 w-auto"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-shmix-muted hover:text-shmix-white transition-colors duration-200 tracking-wide"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="px-5 py-2.5 bg-shmix-teal text-shmix-black text-sm font-heading font-bold uppercase tracking-wider rounded hover:bg-shmix-mint transition-colors duration-200"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-shmix-white p-2 z-[60] relative"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <List size={24} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu — full-screen slide-in panel */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              variants={backdropVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              onClick={close}
            />

            {/* Panel */}
            <motion.div
              key="panel"
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 h-full w-4/5 max-w-sm bg-shmix-dark z-50 flex flex-col"
              style={{ borderLeft: "2px solid #3DBFB0" }}
            >
              {/* Header row */}
              <div className="flex items-center justify-between px-6 h-16 border-b border-shmix-teal/10">
                <Link href="/" onClick={close}>
                  <Image
                    src="/assets/Logo.jpg"
                    alt="Shmix Carpentry & Renovations"
                    width={120}
                    height={36}
                    className="h-8 w-auto"
                  />
                </Link>
                <button
                  onClick={close}
                  aria-label="Close menu"
                  className="text-shmix-muted hover:text-shmix-white transition-colors duration-200 p-1"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Nav links */}
              <motion.nav
                variants={listVariants}
                initial="hidden"
                animate="visible"
                className="flex-1 flex flex-col justify-center px-8 gap-2"
              >
                {NAV_LINKS.map((link) => (
                  <motion.div key={link.href} variants={itemVariants}>
                    <Link
                      href={link.href}
                      onClick={close}
                      className="block text-2xl font-heading font-bold uppercase tracking-wide text-shmix-white/70 hover:text-shmix-teal transition-colors duration-200 py-3 border-b border-shmix-white/5"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </motion.nav>

              {/* CTA pinned to bottom */}
              <motion.div
                variants={ctaVariants}
                initial="hidden"
                animate="visible"
                className="px-6 pb-10 pt-4"
              >
                <Link
                  href="/contact"
                  onClick={close}
                  className="block w-full px-5 py-4 bg-shmix-teal text-shmix-black text-sm font-heading font-bold uppercase tracking-wider rounded text-center hover:bg-shmix-mint transition-colors duration-200"
                >
                  Get a Quote
                </Link>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
