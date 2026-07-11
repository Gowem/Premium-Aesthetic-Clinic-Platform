"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const highlights = [
  "No obligation whatsoever",
  "Honest, expert advice",
  "Complimentary skin assessment",
  "Personalised treatment roadmap",
];

export default function CTA() {
  return (
    <section
      id="cta"
      className="section-padding relative overflow-hidden"
      style={{ backgroundColor: "var(--color-background)" }}
    >
      <div className="container-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden"
          style={{ backgroundColor: "var(--color-primary)" }}
        >
          {/* Background dots */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
              backgroundSize: "30px 30px",
            }}
          />

          {/* Background accent shape */}
          <div
            className="absolute -right-20 -top-20 w-72 h-72 rounded-full opacity-10"
            style={{ backgroundColor: "var(--color-accent)" }}
          />
          <div
            className="absolute -left-10 -bottom-10 w-48 h-48 rounded-full opacity-10"
            style={{ backgroundColor: "var(--color-accent)" }}
          />

          <div className="relative z-10 p-10 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-10">
            {/* Text */}
            <div className="text-center lg:text-left max-w-xl">
              <p
                className="font-inter text-xs font-semibold tracking-[0.25em] uppercase mb-4"
                style={{ color: "var(--color-accent)" }}
              >
                Take the First Step
              </p>
              <h2
                className="font-playfair font-bold text-white mb-4"
                style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", lineHeight: 1.2 }}
              >
                Still Unsure?
                <br />
                <em className="italic font-normal" style={{ color: "var(--color-accent)" }}>
                  That's exactly why we exist.
                </em>
              </h2>
              <p
                className="font-inter text-base mb-8 leading-relaxed"
                style={{ color: "rgba(255,255,255,0.7)" }}
              >
                Book a complimentary Skin Confidence Consultation. No obligation.
                Just an honest conversation with an expert who will put your skin first.
              </p>

              {/* Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {highlights.map((h, i) => (
                  <motion.div
                    key={h}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2 size={16} style={{ color: "var(--color-accent)", flexShrink: 0 }} />
                    <span className="font-inter text-sm text-white/80">{h}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-center lg:items-start">
                <Link href="/consultation" className="btn-accent" id="cta-book-btn">
                  Book Free Consultation
                  <ArrowRight size={18} />
                </Link>
                <a
                  href="tel:+442071234567"
                  className="font-inter font-medium text-sm text-white/70 hover:text-white transition-colors"
                >
                  Or call: +44 20 7123 4567
                </a>
              </div>
            </div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative flex-shrink-0"
            >
              <div
                className="rounded-3xl overflow-hidden"
                style={{ width: "320px", height: "400px" }}
              >
                <img
                  src="https://images.unsplash.com/photo-1607779097040-26e80aa78e66?q=80&w=987&auto=format&fit=crop"
                  alt="Calm, professional aesthetic consultation at Veya"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ y: 10, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="absolute -top-5 -right-5 bg-white rounded-2xl px-4 py-3 soft-shadow"
              >
                <p className="font-inter text-xs font-semibold" style={{ color: "var(--color-primary)" }}>
                  100% Free
                </p>
                <p className="font-inter text-xs" style={{ color: "var(--color-muted)" }}>
                  No obligation
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
