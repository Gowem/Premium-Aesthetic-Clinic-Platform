"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Will I look unnatural after treatment?",
    answer:
      "Never — at least not at Veya. Our entire philosophy is built around natural, subtle results. We use conservative amounts of product and always err on the side of less. The goal is for you to look like a refreshed, healthier version of yourself, not someone who's had obvious work done.",
  },
  {
    question: "How long is the recovery time?",
    answer:
      "Most of our treatments are designed for minimal disruption. HydraFacial and most chemical peels have zero downtime. Microneedling may cause mild redness for 24–48 hours. Injectable treatments like Botox and fillers may have minor swelling or bruising for a few days. We'll always give you a realistic picture during your consultation.",
  },
  {
    question: "How do I know which treatment I need?",
    answer:
      "That's exactly what your complimentary Skin Confidence Consultation is for. We start every client journey with an in-depth consultation that assesses your skin, lifestyle, and goals before making any recommendations. We don't believe in a one-size-fits-all approach.",
  },
  {
    question: "Is the consultation free?",
    answer:
      "Yes — your initial Skin Confidence Consultation is completely complimentary. There's no obligation to book any treatment. Many clients use this session just to understand their skin better and plan a treatment journey at a later date that suits them.",
  },
  {
    question: "Are treatments personalised to me?",
    answer:
      "Absolutely. Every treatment plan we create is bespoke. We consider your skin type, lifestyle factors, previous treatments, budget, and personal goals before recommending anything. No two Veya clients have the same plan.",
  },
  {
    question: "Are your practitioners medically qualified?",
    answer:
      "Yes. All treatments at Veya are performed by medically qualified practitioners. Dr. Amara Okafor holds an MBBS degree and advanced qualifications in aesthetic medicine. We believe medical oversight is non-negotiable when it comes to injectable and laser treatments.",
  },
  {
    question: "What if I change my mind after booking?",
    answer:
      "No problem at all. We offer free cancellation or rescheduling up to 24 hours before your appointment with no charge. We understand that booking an aesthetic treatment can feel like a big decision and we want you to feel completely comfortable.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="section-padding" style={{ backgroundColor: "var(--color-surface)" }}>
      <div className="container-xl mx-auto max-w-3xl">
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
            Common Questions
          </p>
          <h2
            className="font-playfair font-bold"
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "var(--color-primary)",
            }}
          >
            Frequently Asked Questions
          </h2>
        </motion.div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className="bg-white rounded-2xl overflow-hidden soft-shadow"
              style={{ border: "1px solid rgba(0,0,0,0.04)" }}
            >
              <button
                id={`faq-btn-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors duration-200"
                style={{
                  backgroundColor: open === i ? "rgba(29,59,54,0.03)" : "transparent",
                }}
                aria-expanded={open === i}
              >
                <span
                  className="font-inter font-medium text-base pr-4"
                  style={{ color: "var(--color-text)" }}
                >
                  {faq.question}
                </span>
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{
                    backgroundColor:
                      open === i ? "var(--color-primary)" : "var(--color-surface)",
                  }}
                >
                  {open === i ? (
                    <Minus size={16} color="white" />
                  ) : (
                    <Plus size={16} style={{ color: "var(--color-primary)" }} />
                  )}
                </div>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    style={{ overflow: "hidden" }}
                  >
                    <div
                      className="px-6 pb-5 font-inter text-sm leading-relaxed"
                      style={{ color: "var(--color-muted)" }}
                    >
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
