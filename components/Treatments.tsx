"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const treatments = [
  {
    name: "HydraFacial",
    category: "Skin Health",
    description:
      "A gentle, multi-step facial that deeply cleanses, exfoliates, and hydrates. Suitable for all skin types with zero downtime.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1170&auto=format&fit=crop",
    duration: "60 min",
    ideal: "All skin types",
    accent: "#E8F0EE",
  },
  {
    name: "Laser Rejuvenation",
    category: "Advanced Treatment",
    description:
      "Precision laser technology to improve skin texture, tone, and firmness. Clinically proven results with minimal recovery.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1170&auto=format&fit=crop",
    duration: "45–90 min",
    ideal: "Pigmentation & texture",
    accent: "#EEF0E8",
  },
  {
    name: "Chemical Peels",
    category: "Skin Renewal",
    description:
      "Carefully selected chemical exfoliants that resurface the skin, targeting sun damage, acne marks, and dullness.",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1170&auto=format&fit=crop",
    duration: "30–60 min",
    ideal: "Uneven skin tone",
    accent: "#F0E8EE",
  },
  {
    name: "Microneedling",
    category: "Collagen Induction",
    description:
      "Stimulates your skin's natural collagen production, improving fine lines, pores, and overall skin quality.",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=1171&auto=format&fit=crop",
    duration: "60–75 min",
    ideal: "Fine lines & scars",
    accent: "#E8EEF0",
  },
  {
    name: "Botox Consultation",
    category: "Muscle Relaxant",
    description:
      "A medical consultation-first approach to muscle relaxant injections. We prioritise natural-looking, subtle results every time.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=987&auto=format&fit=crop",
    duration: "30–45 min",
    ideal: "Expression lines",
    accent: "#EEE8F0",
  },
  {
    name: "Dermal Fillers",
    category: "Volume Restoration",
    description:
      "Hyaluronic acid-based fillers that restore natural volume and contour — applied conservatively for balanced, harmonious results.",
    image: "https://images.unsplash.com/photo-1601049676869-702ea24cfd58?q=80&w=1169&auto=format&fit=crop",
    duration: "30–60 min",
    ideal: "Volume & contour",
    accent: "#F0EDE8",
  },
];

export default function Treatments() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="treatments"
      className="section-padding"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <div className="container-xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p
            className="font-inter text-xs font-semibold tracking-[0.25em] uppercase mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            What We Offer
          </p>
          <h2
            className="font-playfair font-bold mb-4"
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "var(--color-primary)",
            }}
          >
            Treatments Designed
            <br />
            <em className="italic font-normal">for Your Skin</em>
          </h2>
          <p
            className="font-inter text-base max-w-xl mx-auto leading-relaxed"
            style={{ color: "var(--color-muted)" }}
          >
            Every treatment at Veya is tailored to your individual skin goals. We'll
            always recommend only what's right for you.
          </p>
        </motion.div>

        {/* Treatment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {treatments.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="bg-white rounded-3xl overflow-hidden soft-shadow hover-shadow cursor-pointer group"
              style={{ border: "1px solid rgba(0,0,0,0.04)" }}
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ height: "220px" }}>
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 50%, rgba(29,59,54,0.5) 100%)",
                  }}
                />
                {/* Category badge */}
                <span
                  className="absolute top-4 left-4 font-inter text-xs font-semibold tracking-wide px-3 py-1.5 rounded-full"
                  style={{
                    backgroundColor: "rgba(250,249,247,0.9)",
                    color: "var(--color-primary)",
                  }}
                >
                  {t.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3
                  className="font-playfair font-semibold text-xl mb-2"
                  style={{ color: "var(--color-primary)" }}
                >
                  {t.name}
                </h3>
                <p
                  className="font-inter text-sm leading-relaxed mb-5"
                  style={{ color: "var(--color-muted)" }}
                >
                  {t.description}
                </p>

                {/* Meta info */}
                <div className="flex gap-4 mb-5">
                  <div className="flex flex-col">
                    <span
                      className="font-inter text-xs font-semibold uppercase tracking-wider"
                      style={{ color: "var(--color-accent)" }}
                    >
                      Duration
                    </span>
                    <span
                      className="font-inter text-sm"
                      style={{ color: "var(--color-text)" }}
                    >
                      {t.duration}
                    </span>
                  </div>
                  <div
                    className="w-px"
                    style={{ backgroundColor: "var(--color-surface)" }}
                  />
                  <div className="flex flex-col">
                    <span
                      className="font-inter text-xs font-semibold uppercase tracking-wider"
                      style={{ color: "var(--color-accent)" }}
                    >
                      Ideal For
                    </span>
                    <span
                      className="font-inter text-sm"
                      style={{ color: "var(--color-text)" }}
                    >
                      {t.ideal}
                    </span>
                  </div>
                </div>

                <Link
                  href="/consultation"
                  className="flex items-center gap-2 font-inter text-sm font-semibold transition-colors group/link"
                  style={{ color: "var(--color-primary)" }}
                >
                  Book This Treatment
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover/link:translate-x-1"
                  />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p
            className="font-inter text-sm mb-5"
            style={{ color: "var(--color-muted)" }}
          >
            Not sure which treatment is right for you?
          </p>
          <Link href="/consultation" className="btn-primary">
            Book a Free Skin Assessment
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
