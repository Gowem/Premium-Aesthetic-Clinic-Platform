"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Users } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const credentials = [
  { icon: GraduationCap, text: "MBBS, University of London" },
  { icon: Award, text: "Diploma in Aesthetic Medicine" },
  { icon: Users, text: "10+ Years Clinical Experience" },
];

export default function MeetPractitioner() {
  return (
    <section
      id="practitioner"
      className="section-padding"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <div className="container-xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <p
              className="font-inter text-xs font-semibold tracking-[0.25em] uppercase mb-4"
              style={{ color: "var(--color-accent)" }}
            >
              Meet Your Practitioner
            </p>
            <h2
              className="font-playfair font-bold mb-2"
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                color: "var(--color-primary)",
              }}
            >
              Dr. Amara Okafor
            </h2>
            <p
              className="font-inter text-base mb-6"
              style={{ color: "var(--color-accent)" }}
            >
              Founder & Lead Aesthetic Practitioner
            </p>

            <div
              className="w-12 h-0.5 mb-8"
              style={{ background: "var(--color-accent)" }}
            />

            <p
              className="font-inter text-base leading-relaxed mb-5"
              style={{ color: "var(--color-muted)" }}
            >
              Dr. Amara Okafor trained at some of the UK's most respected medical institutions
              before dedicating her practice to aesthetic medicine. She founded Veya after recognising
              a gap in the market for clinics that genuinely listen.
            </p>
            <p
              className="font-inter text-base leading-relaxed mb-8"
              style={{ color: "var(--color-muted)" }}
            >
              Her approach is built on education first, treatment second. Every consultation
              with Dr. Okafor begins with an honest conversation about what you actually need —
              not what's most profitable.
            </p>

            {/* Credentials */}
            <div className="flex flex-col gap-4 mb-8">
              {credentials.map((cred, i) => {
                const Icon = cred.icon;
                return (
                  <motion.div
                    key={cred.text}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="flex items-center gap-3"
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: "rgba(201,166,107,0.15)" }}
                    >
                      <Icon size={16} style={{ color: "var(--color-accent)" }} />
                    </div>
                    <span
                      className="font-inter text-sm font-medium"
                      style={{ color: "var(--color-text)" }}
                    >
                      {cred.text}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <Link href="/consultation" className="btn-primary">
              Book with Dr. Okafor
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 relative"
          >
            <div
              className="relative rounded-3xl overflow-hidden soft-shadow"
              style={{ aspectRatio: "3/4" }}
            >
              <img
                src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=987&auto=format&fit=crop"
                alt="Dr. Amara Okafor, Lead Aesthetic Practitioner at Veya"
                className="w-full h-full object-cover object-top"
              />
              {/* Gradient overlay at bottom */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 60%, rgba(29,59,54,0.3) 100%)",
                }}
              />
            </div>

            {/* Experience badge */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              className="absolute -bottom-5 -left-5 bg-white rounded-2xl p-5 soft-shadow"
            >
              <div
                className="font-playfair font-bold text-4xl"
                style={{ color: "var(--color-primary)" }}
              >
                10+
              </div>
              <div
                className="font-inter text-xs font-medium tracking-wide"
                style={{ color: "var(--color-muted)" }}
              >
                Years Experience
              </div>
            </motion.div>

            {/* Decorative ring */}
            <div
              className="absolute -top-6 -right-6 w-28 h-28 rounded-full border-2 opacity-20 -z-10"
              style={{ borderColor: "var(--color-accent)" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
