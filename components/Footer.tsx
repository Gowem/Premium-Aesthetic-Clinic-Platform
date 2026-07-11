"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}

const footerLinks = {
  treatments: [
    "HydraFacial",
    "Laser Rejuvenation",
    "Chemical Peels",
    "Microneedling",
    "Botox Consultation",
    "Dermal Fillers",
  ],
  clinic: [
    { label: "Our Story", href: "#story" },
    { label: "Meet the Team", href: "#practitioner" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ],
};

export default function Footer() {
  const handleScrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="relative overflow-hidden"
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      {/* Decorative top border */}
      <div
        className="h-1 w-full"
        style={{ background: "linear-gradient(90deg, var(--color-accent), var(--color-primary-light), var(--color-accent))" }}
      />

      <div className="container-xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="font-playfair text-3xl font-bold text-white mb-1">Veya</h3>
              <p
                className="font-inter text-xs font-medium tracking-[0.25em] uppercase"
                style={{ color: "var(--color-accent)" }}
              >
                Aesthetic Clinic
              </p>
            </div>
            <p className="font-inter text-sm leading-relaxed mb-6 opacity-70 text-white">
              Expert-led aesthetic care designed around you. Natural results, personalised treatment plans, no pressure.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "white" }}
              >
                <InstagramIcon />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "white" }}
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          {/* Treatments */}
          <div>
            <h4
              className="font-inter font-semibold text-sm tracking-wider uppercase mb-5"
              style={{ color: "var(--color-accent)" }}
            >
              Treatments
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.treatments.map((t) => (
                <li key={t}>
                  <span className="font-inter text-sm text-white opacity-60 hover:opacity-100 transition-opacity cursor-default">
                    {t}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinic */}
          <div>
            <h4
              className="font-inter font-semibold text-sm tracking-wider uppercase mb-5"
              style={{ color: "var(--color-accent)" }}
            >
              Clinic
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.clinic.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleScrollTo(link.href)}
                    className="font-inter text-sm text-white opacity-60 hover:opacity-100 transition-opacity text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <Link
                  href="/consultation"
                  className="font-inter text-sm flex items-center gap-1 font-medium transition-colors"
                  style={{ color: "var(--color-accent)" }}
                >
                  Book Consultation <ArrowRight size={14} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="font-inter font-semibold text-sm tracking-wider uppercase mb-5"
              style={{ color: "var(--color-accent)" }}
            >
              Contact
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 flex-shrink-0 opacity-60 text-white" />
                <span className="font-inter text-sm text-white opacity-60">
                  42 Harley Street,<br />London, W1G 9PR
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="flex-shrink-0 opacity-60 text-white" />
                <a
                  href="tel:+442071234567"
                  className="font-inter text-sm text-white opacity-60 hover:opacity-100 transition-opacity"
                >
                  +44 20 7123 4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="flex-shrink-0 opacity-60 text-white" />
                <a
                  href="mailto:hello@veya.clinic"
                  className="font-inter text-sm text-white opacity-60 hover:opacity-100 transition-opacity"
                >
                  hello@veya.clinic
                </a>
              </li>
            </ul>

            <div className="mt-6 p-4 rounded-2xl" style={{ backgroundColor: "rgba(255,255,255,0.06)" }}>
              <p className="font-inter text-xs text-white opacity-50 leading-relaxed">
                Mon – Fri: 9am – 7pm<br />
                Saturday: 10am – 5pm<br />
                Sunday: Closed
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          <p className="font-inter text-xs text-white opacity-40">
            © {new Date().getFullYear()} Veya Aesthetic Clinic. All rights reserved.
          </p>
          <p className="font-inter text-xs text-white opacity-30 text-center">
            All treatments are performed by qualified medical practitioners. Results may vary between individuals.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-inter text-xs text-white opacity-40 hover:opacity-70 transition-opacity">
              Privacy Policy
            </a>
            <a href="#" className="font-inter text-xs text-white opacity-40 hover:opacity-70 transition-opacity">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
