"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: i * 0.15,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

export default function Hero() {
  const handleScroll = () => {
    const el = document.getElementById("trust");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop"
          alt="Modern aesthetic clinic treatment room"
          className="w-full h-full object-cover"
        />
        {/* Dark gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(29,59,54,0.82) 0%, rgba(29,59,54,0.6) 50%, rgba(0,0,0,0.4) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container-xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Eyebrow tag */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="mb-6"
        >
          <span
            className="inline-flex items-center gap-2 font-inter text-xs font-semibold tracking-[0.3em] uppercase px-5 py-2 rounded-full"
            style={{
              color: "var(--color-accent)",
              backgroundColor: "rgba(201,166,107,0.15)",
              border: "1px solid rgba(201,166,107,0.3)",
            }}
          >
            Medical-Led Aesthetic Care
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="font-playfair font-bold text-white mb-6 leading-tight"
          style={{ fontSize: "clamp(2.8rem, 7vw, 6rem)" }}
        >
          Naturally Radiant
          <br />
          <em
            className="font-playfair italic font-normal"
            style={{ color: "var(--color-accent)" }}
          >
            Skin.
          </em>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="font-inter text-lg md:text-xl text-white/80 max-w-2xl mb-4 leading-relaxed"
        >
          Expert-led aesthetic care designed around you.
        </motion.p>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="font-inter text-base md:text-lg text-white/60 max-w-xl mb-10 leading-relaxed"
        >
          Feel more confident in your skin with personalised, evidence-based treatments
          that respect your natural features.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <Link
            href="/consultation"
            id="hero-book-btn"
            className="btn-accent"
            style={{ fontSize: "16px" }}
          >
            Book Consultation
            <ArrowRight size={18} />
          </Link>
          <button
            onClick={() => {
              const el = document.getElementById("treatments");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-secondary"
            style={{
              backgroundColor: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              borderColor: "rgba(255,255,255,0.4)",
              color: "white",
            }}
          >
            Explore Treatments
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={5}
          onClick={handleScroll}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity"
          aria-label="Scroll down"
        >
          <span className="font-inter text-xs text-white tracking-widest uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={20} className="text-white" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
