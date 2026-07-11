"use client";

import { motion } from "framer-motion";
import { Heart, Leaf, Shield } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Healthy Skin",
    desc: "We focus on improving skin health, not just appearances. Every treatment plan is built around what's best for your unique skin.",
  },
  {
    icon: Leaf,
    title: "Natural Results",
    desc: "Our philosophy is simple: you should look like a more radiant version of yourself — never someone else.",
  },
  {
    icon: Shield,
    title: "No Pressure",
    desc: "We never upsell or push treatments. If something isn't right for you, we'll be the first to say so.",
  },
];

export default function ClinicStory() {
  return (
    <section id="story" className="section-padding" style={{ backgroundColor: "var(--color-background)" }}>
      <div className="container-xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden soft-shadow" style={{ aspectRatio: "4/5" }}>
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop"
                alt="Veya Aesthetic Clinic consultation room"
                className="w-full h-full object-cover"
              />
              {/* Accent overlay card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="absolute bottom-8 left-8 right-8 glass rounded-2xl p-5"
              >
                <p
                  className="font-playfair italic text-lg leading-snug"
                  style={{ color: "var(--color-primary)" }}
                >
                  "Aesthetic medicine should never make you look like someone else."
                </p>
                <p
                  className="font-inter text-xs font-medium mt-2"
                  style={{ color: "var(--color-accent)" }}
                >
                  — Dr. Amara Okafor, Founder
                </p>
              </motion.div>
            </div>

            {/* Decorative element */}
            <div
              className="absolute -top-6 -right-6 w-32 h-32 rounded-full opacity-10 -z-10"
              style={{ backgroundColor: "var(--color-accent)" }}
            />
            <div
              className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full opacity-10 -z-10"
              style={{ backgroundColor: "var(--color-primary)" }}
            />
          </motion.div>

          {/* Text Side */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p
                className="font-inter text-xs font-semibold tracking-[0.25em] uppercase mb-4"
                style={{ color: "var(--color-accent)" }}
              >
                Our Story
              </p>
              <h2
                className="font-playfair font-bold mb-6"
                style={{
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  color: "var(--color-primary)",
                  lineHeight: 1.2,
                }}
              >
                Aesthetic medicine that
                <br />
                <em className="italic font-normal">respects who you are.</em>
              </h2>

              <div
                className="w-12 h-0.5 mb-8"
                style={{ background: "var(--color-accent)" }}
              />

              <p
                className="font-inter text-base leading-relaxed mb-6"
                style={{ color: "var(--color-muted)" }}
              >
                At Veya, we believe aesthetic medicine should never make you look like someone else.
                Every treatment begins with understanding your skin, lifestyle, and goals — before
                we ever discuss any procedure.
              </p>
              <p
                className="font-inter text-base leading-relaxed mb-10"
                style={{ color: "var(--color-muted)" }}
              >
                We founded Veya after years of seeing patients left feeling over-treated,
                pressured, or simply unheard. We created a different kind of clinic — one where
                honesty and results go hand in hand.
              </p>
            </motion.div>

            {/* Values */}
            <div className="flex flex-col gap-6">
              {values.map((val, i) => {
                const Icon = val.icon;
                return (
                  <motion.div
                    key={val.title}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.6 }}
                    className="flex items-start gap-4"
                  >
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: "rgba(201,166,107,0.12)" }}
                    >
                      <Icon size={20} style={{ color: "var(--color-accent)" }} />
                    </div>
                    <div>
                      <h4
                        className="font-inter font-semibold text-sm mb-1"
                        style={{ color: "var(--color-text)" }}
                      >
                        {val.title}
                      </h4>
                      <p
                        className="font-inter text-sm leading-relaxed"
                        style={{ color: "var(--color-muted)" }}
                      >
                        {val.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
