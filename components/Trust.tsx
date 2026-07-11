"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const trustItems = [
  "Medical-led consultations",
  "Individual treatment plans",
  "Transparent pricing",
  "Comfortable private clinic",
  "Thousands of happy clients",
];

export default function Trust() {
  return (
    <section id="trust" className="py-10 px-6" style={{ backgroundColor: "var(--color-primary)" }}>
      <div className="container-xl mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {trustItems.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex items-center gap-3"
            >
              <CheckCircle2
                size={18}
                style={{ color: "var(--color-accent)", flexShrink: 0 }}
              />
              <span className="font-inter text-sm font-medium text-white/85 whitespace-nowrap">
                {item}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
