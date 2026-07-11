"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Emily R.",
    age: "34",
    treatment: "HydraFacial",
    quote:
      "I finally found a clinic that actually listened. No pressure. No upselling. Just honest advice and genuinely beautiful results. My skin has never felt better.",
    rating: 5,
    initials: "ER",
    color: "#E8F0EE",
  },
  {
    name: "Priya M.",
    age: "41",
    treatment: "Dermal Fillers",
    quote:
      "I was terrified of looking 'done'. Dr. Okafor completely understood. The results are so subtle that even my husband wasn't sure what had changed — just that I looked refreshed.",
    rating: 5,
    initials: "PM",
    color: "#F0EDE8",
  },
  {
    name: "James T.",
    age: "38",
    treatment: "Laser Rejuvenation",
    quote:
      "The consultation alone was worth the visit. Completely transparent about what treatments would and wouldn't help me. Rare to find that level of honesty in aesthetics.",
    rating: 5,
    initials: "JT",
    color: "#EEF0E8",
  },
  {
    name: "Sofia K.",
    age: "29",
    treatment: "Microneedling",
    quote:
      "Three sessions in and the texture of my skin is unrecognisable. The team made me feel completely at ease throughout. I wouldn't go anywhere else now.",
    rating: 5,
    initials: "SK",
    color: "#E8EEF0",
  },
  {
    name: "Layla H.",
    age: "45",
    treatment: "Chemical Peel",
    quote:
      "I came in feeling self-conscious about sun damage and pigmentation. The treatment roadmap they created for me was thorough and realistic. I'm genuinely thrilled.",
    rating: 5,
    initials: "LH",
    color: "#EEE8F0",
  },
  {
    name: "Marcus O.",
    age: "36",
    treatment: "Botox Consultation",
    quote:
      "First time in a clinic like this. I was nervous but the team put me completely at ease. They actually recommended I don't need as much as I thought — honest and refreshing.",
    rating: 5,
    initials: "MO",
    color: "#F0E8EE",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} fill="#C9A66B" color="#C9A66B" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-padding"
      style={{ backgroundColor: "var(--color-background)" }}
    >
      <div className="container-xl mx-auto">
        {/* Header */}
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
            Client Stories
          </p>
          <h2
            className="font-playfair font-bold"
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "var(--color-primary)",
            }}
          >
            What Our Clients Say
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-white rounded-3xl p-7 soft-shadow hover-shadow"
              style={{ border: "1px solid rgba(0,0,0,0.04)" }}
            >
              {/* Stars */}
              <StarRating count={t.rating} />

              {/* Quote */}
              <blockquote
                className="font-playfair italic text-base leading-relaxed my-5"
                style={{ color: "var(--color-text)" }}
              >
                "{t.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4" style={{ borderTop: "1px solid var(--color-surface)" }}>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-inter font-semibold text-sm"
                  style={{ backgroundColor: t.color, color: "var(--color-primary)" }}
                >
                  {t.initials}
                </div>
                <div>
                  <p
                    className="font-inter font-semibold text-sm"
                    style={{ color: "var(--color-text)" }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="font-inter text-xs"
                    style={{ color: "var(--color-muted)" }}
                  >
                    {t.treatment} · Age {t.age}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Review Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col items-center mt-12 gap-2"
        >
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} fill="#C9A66B" color="#C9A66B" />
            ))}
          </div>
          <p className="font-inter text-sm" style={{ color: "var(--color-muted)" }}>
            <strong style={{ color: "var(--color-primary)" }}>4.9 / 5</strong> from 200+ verified client reviews
          </p>
        </motion.div>
      </div>
    </section>
  );
}
