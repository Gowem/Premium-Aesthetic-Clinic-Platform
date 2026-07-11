"use client";

import { motion } from "framer-motion";

export default function BeforeAfter() {
  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="container-xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Philosophy text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p
              className="font-inter text-xs font-semibold tracking-[0.25em] uppercase mb-4"
              style={{ color: "var(--color-accent)" }}
            >
              Our Philosophy
            </p>
            <h2
              className="font-playfair font-bold text-white mb-6 leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Results That Feel
              <br />
              <em
                className="italic font-normal"
                style={{ color: "var(--color-accent)" }}
              >
                Like You.
              </em>
            </h2>

            <div
              className="w-12 h-0.5 mb-8"
              style={{ background: "var(--color-accent)" }}
            />

            <p
              className="font-inter text-base leading-relaxed mb-6"
              style={{ color: "rgba(255,255,255,0.7)" }}
            >
              We don't believe in dramatic transformations that leave you looking
              unrecognisable. Our goal is always to help you look like the best version
              of yourself — not a filtered, altered version.
            </p>
            <p
              className="font-inter text-base leading-relaxed mb-8"
              style={{ color: "rgba(255,255,255,0.7)" }}
            >
              Every treatment is calibrated for subtlety. We measure success by
              how natural your results look — and how confident you feel. Many of our
              clients tell us friends noticed they "looked well rested," not that
              they'd had anything done.
            </p>

            <blockquote
              className="border-l-2 pl-6 py-2"
              style={{ borderColor: "var(--color-accent)" }}
            >
              <p
                className="font-playfair italic text-xl text-white/90"
              >
                "The best aesthetic work is the kind no one can tell you've had."
              </p>
              <cite
                className="font-inter text-xs mt-3 block"
                style={{ color: "var(--color-accent)" }}
              >
                — Dr. Amara Okafor
              </cite>
            </blockquote>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden" style={{ aspectRatio: "4/5" }}>
              <img
                src="https://images.unsplash.com/photo-1651008376811-b90baee60c1f?q=80&w=987&auto=format&fit=crop"
                alt="Natural, radiant skin results at Veya Aesthetic Clinic"
                className="w-full h-full object-cover"
              />
              {/* Overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 40%, rgba(29,59,54,0.6) 100%)",
                }}
              />

              {/* Card overlay */}
              <div
                className="absolute bottom-8 left-6 right-6 p-5 rounded-2xl"
                style={{ backgroundColor: "rgba(250,249,247,0.12)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.2)" }}
              >
                <p className="font-inter text-sm text-white/90 text-center leading-relaxed">
                  We focus on <strong>skin health</strong> and <strong>natural enhancement</strong> — never dramatic changes.
                </p>
              </div>
            </div>

            {/* Decorative circles */}
            <div
              className="absolute -top-8 -right-8 w-36 h-36 rounded-full opacity-10 border-2"
              style={{ borderColor: "var(--color-accent)" }}
            />
            <div
              className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full opacity-20"
              style={{ backgroundColor: "var(--color-accent)" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
