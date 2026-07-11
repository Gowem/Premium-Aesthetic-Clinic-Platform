"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Clock, Star, Shield } from "lucide-react";
import ConsultationForm from "@/components/ConsultationForm";
import Link from "next/link";

const benefits = [
  "Personal skin assessment",
  "Tailored treatment recommendations",
  "Completely honest advice",
  "Zero pressure — ever",
  "Understand all your options",
];

const consultationIncludes = [
  { icon: Clock, title: "30-min consultation", desc: "Unhurried, focused time with your practitioner" },
  { icon: CheckCircle2, title: "In-depth skin analysis", desc: "Professional assessment of your skin's unique needs" },
  { icon: CheckCircle2, title: "Lifestyle discussion", desc: "We factor in your routine, diet, and daily habits" },
  { icon: CheckCircle2, title: "Treatment roadmap", desc: "A clear plan tailored to your goals and budget" },
  { icon: CheckCircle2, title: "Open Q&A", desc: "Ask anything — we'll give you straight, honest answers" },
];

const miniTestimonials = [
  {
    quote: "I came in thinking I needed filler. They talked me out of it and showed me a better option. Truly refreshing.",
    name: "Rachel S., 38",
    initials: "RS",
  },
  {
    quote: "The consultation alone was more valuable than anything else I'd paid for in skincare. Game-changing.",
    name: "Tom K., 44",
    initials: "TK",
  },
  {
    quote: "No pressure at all. I left with a plan and peace of mind. Booked my first treatment two weeks later.",
    name: "Nadia O., 31",
    initials: "NO",
  },
];

const faqItems = [
  {
    q: "Is this consultation really free?",
    a: "Yes, 100%. There's no charge for the consultation and absolutely no obligation to book any treatment.",
  },
  {
    q: "Will I be pressured to buy something?",
    a: "Never. We're not commission-based and we don't upsell. If a treatment isn't right for you, we'll say so.",
  },
  {
    q: "How long does it take?",
    a: "Your consultation is approximately 30 minutes. We'd rather give you proper time than rush.",
  },
  {
    q: "Can I do this online?",
    a: "We offer both in-clinic and video consultations. Select your preferred option when booking.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--color-background)" }}>
      {/* Minimal brand header */}
      <header
        className="py-4 px-6"
        style={{ backgroundColor: "var(--color-primary)" }}
      >
        <div className="container-xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex flex-col leading-none">
            <span className="font-playfair text-xl font-bold text-white">Veya</span>
            <span
              className="font-inter text-[10px] font-medium tracking-[0.2em] uppercase"
              style={{ color: "var(--color-accent)" }}
            >
              Aesthetic Clinic
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Shield size={14} style={{ color: "var(--color-accent)" }} />
            <span className="font-inter text-xs text-white/60">
              Medical-led · Confidential · No Obligation
            </span>
          </div>
        </div>
      </header>

      <div className="container-xl mx-auto px-6">
        {/* Hero Section */}
        <section className="py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left: Copy */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Trust tag */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} fill="#C9A66B" color="#C9A66B" />
                  ))}
                </div>
                <span className="font-inter text-xs" style={{ color: "var(--color-muted)" }}>
                  4.9 from 200+ clients
                </span>
              </div>

              <h1
                className="font-playfair font-bold mb-4 leading-tight"
                style={{
                  fontSize: "clamp(2rem, 5vw, 3.5rem)",
                  color: "var(--color-primary)",
                }}
              >
                Not Sure What Your
                <br />
                <em
                  className="italic font-normal"
                  style={{ color: "var(--color-accent)" }}
                >
                  Skin Actually Needs?
                </em>
              </h1>

              <p
                className="font-inter text-lg leading-relaxed mb-3"
                style={{ color: "var(--color-text)" }}
              >
                Book a complimentary <strong>Skin Confidence Consultation.</strong>
              </p>
              <p
                className="font-inter text-base leading-relaxed mb-8"
                style={{ color: "var(--color-muted)" }}
              >
                Understand your skin before spending money on treatments. Get honest, expert
                advice with no pressure and no obligations.
              </p>

              {/* Benefits checklist */}
              <div className="flex flex-col gap-3 mb-10">
                {benefits.map((b, i) => (
                  <motion.div
                    key={b}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2
                      size={18}
                      style={{ color: "var(--color-primary)", flexShrink: 0 }}
                    />
                    <span
                      className="font-inter text-base font-medium"
                      style={{ color: "var(--color-text)" }}
                    >
                      {b}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Clinic image */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="hidden lg:block rounded-3xl overflow-hidden soft-shadow"
                style={{ height: "240px" }}
              >
                <img
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1153&auto=format&fit=crop"
                  alt="Veya Aesthetic Clinic consultation room"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </motion.div>

            {/* Right: Form Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:sticky lg:top-8"
            >
              <div
                className="bg-white rounded-3xl p-8 soft-shadow"
                style={{ border: "1px solid rgba(0,0,0,0.06)" }}
              >
                {/* Form header */}
                <div className="text-center mb-7">
                  <div
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 font-inter text-xs font-semibold"
                    style={{
                      backgroundColor: "rgba(201,166,107,0.1)",
                      color: "var(--color-accent)",
                    }}
                  >
                    ✦ Free · No Obligation · Confidential
                  </div>
                  <h2
                    className="font-playfair font-bold text-2xl"
                    style={{ color: "var(--color-primary)" }}
                  >
                    Reserve My Consultation
                  </h2>
                  <p
                    className="font-inter text-sm mt-2"
                    style={{ color: "var(--color-muted)" }}
                  >
                    Typically responds within 2 hours
                  </p>
                </div>

                <ConsultationForm />
              </div>

              {/* Trust footnote */}
              <div className="flex items-center justify-center gap-4 mt-4">
                <div className="flex items-center gap-1.5">
                  <Shield size={13} style={{ color: "var(--color-muted)" }} />
                  <span className="font-inter text-xs" style={{ color: "var(--color-muted)" }}>
                    GDPR Compliant
                  </span>
                </div>
                <span style={{ color: "var(--color-muted)" }}>·</span>
                <span className="font-inter text-xs" style={{ color: "var(--color-muted)" }}>
                  Medical-grade confidentiality
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* What's Included Section */}
        <section className="py-14 border-t" style={{ borderColor: "var(--color-surface)" }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-10"
          >
            <h2
              className="font-playfair font-bold text-3xl"
              style={{ color: "var(--color-primary)" }}
            >
              Your Consultation Includes
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {consultationIncludes.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-white rounded-2xl p-5 text-center soft-shadow"
                  style={{ border: "1px solid rgba(0,0,0,0.04)" }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3"
                    style={{ backgroundColor: "rgba(29,59,54,0.07)" }}
                  >
                    <Icon size={18} style={{ color: "var(--color-primary)" }} />
                  </div>
                  <h4
                    className="font-inter font-semibold text-sm mb-1"
                    style={{ color: "var(--color-text)" }}
                  >
                    {item.title}
                  </h4>
                  <p className="font-inter text-xs" style={{ color: "var(--color-muted)" }}>
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Mini Testimonials */}
        <section className="py-14 border-t" style={{ borderColor: "var(--color-surface)" }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-10"
          >
            <h2
              className="font-playfair font-bold text-3xl"
              style={{ color: "var(--color-primary)" }}
            >
              What Clients Say
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {miniTestimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white rounded-2xl p-6 soft-shadow"
                style={{ border: "1px solid rgba(0,0,0,0.04)" }}
              >
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={13} fill="#C9A66B" color="#C9A66B" />
                  ))}
                </div>
                <p
                  className="font-playfair italic text-base leading-relaxed mb-5"
                  style={{ color: "var(--color-text)" }}
                >
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center font-inter font-semibold text-sm"
                    style={{
                      backgroundColor: "rgba(29,59,54,0.08)",
                      color: "var(--color-primary)",
                    }}
                  >
                    {t.initials}
                  </div>
                  <span className="font-inter text-sm font-medium" style={{ color: "var(--color-text)" }}>
                    {t.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Quick FAQ */}
        <section className="py-14 border-t" style={{ borderColor: "var(--color-surface)" }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-10"
          >
            <h2
              className="font-playfair font-bold text-3xl"
              style={{ color: "var(--color-primary)" }}
            >
              Quick Answers
            </h2>
          </motion.div>

          <div className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
            {faqItems.map((item, i) => (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white rounded-2xl p-5 soft-shadow"
                style={{ border: "1px solid rgba(0,0,0,0.04)" }}
              >
                <h4
                  className="font-inter font-semibold text-sm mb-2"
                  style={{ color: "var(--color-primary)" }}
                >
                  {item.q}
                </h4>
                <p className="font-inter text-sm" style={{ color: "var(--color-muted)" }}>
                  {item.a}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Bottom Repeat CTA */}
        <section className="py-10 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h3
              className="font-playfair font-bold text-2xl mb-3"
              style={{ color: "var(--color-primary)" }}
            >
              Ready to understand your skin?
            </h3>
            <p className="font-inter text-base mb-6" style={{ color: "var(--color-muted)" }}>
              Scroll up to book your free consultation or call us directly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="btn-primary"
              >
                Book Free Consultation
              </button>
              <a href="tel:+442071234567" className="btn-secondary">
                Call +44 20 7123 4567
              </a>
            </div>
          </motion.div>
        </section>
      </div>

      {/* Minimal Footer */}
      <footer
        className="py-6 px-6 text-center"
        style={{ backgroundColor: "var(--color-primary)" }}
      >
        <p className="font-inter text-xs text-white/40">
          © {new Date().getFullYear()} Veya Aesthetic Clinic · All treatments performed by medically qualified practitioners ·
          Results may vary
        </p>
      </footer>
    </div>
  );
}
