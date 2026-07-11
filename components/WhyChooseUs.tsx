"use client";

import { motion } from "framer-motion";
import { Star, Award, Users, Clock, MessageCircleHeart, Lock } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Medically Qualified Team",
    description:
      "Every practitioner at Veya holds advanced medical qualifications. Your safety and results are non-negotiable.",
  },
  {
    icon: Users,
    title: "Personalised, Not Formulaic",
    description:
      "No two clients are the same. We design a bespoke treatment pathway for every individual based on their unique skin and lifestyle.",
  },
  {
    icon: MessageCircleHeart,
    title: "Honest Consultation",
    description:
      "We'll tell you what we genuinely believe will help — and what we think you don't need. No upselling, ever.",
  },
  {
    icon: Star,
    title: "Natural-First Philosophy",
    description:
      "Our aesthetic approach is guided by subtlety. We enhance what's already there, never creating an over-treated look.",
  },
  {
    icon: Clock,
    title: "Minimal Disruption",
    description:
      "We design treatment plans around your lifestyle. Most of our treatments require little to no downtime.",
  },
  {
    icon: Lock,
    title: "Completely Confidential",
    description:
      "Your consultation and treatment journey remain entirely private. We maintain the highest standards of patient discretion.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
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
            Why Veya
          </p>
          <h2
            className="font-playfair font-bold"
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "var(--color-primary)",
            }}
          >
            The Veya Difference
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group p-8 rounded-3xl bg-white soft-shadow hover-shadow transition-all duration-300"
                style={{ border: "1px solid rgba(0,0,0,0.04)" }}
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(29,59,54,0.08), rgba(201,166,107,0.1))",
                  }}
                >
                  <Icon size={22} style={{ color: "var(--color-primary)" }} />
                </div>
                <h3
                  className="font-playfair font-semibold text-lg mb-3"
                  style={{ color: "var(--color-primary)" }}
                >
                  {reason.title}
                </h3>
                <p
                  className="font-inter text-sm leading-relaxed"
                  style={{ color: "var(--color-muted)" }}
                >
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
