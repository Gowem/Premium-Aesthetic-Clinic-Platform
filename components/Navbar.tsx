"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { label: "Treatments", href: "#treatments" },
  { label: "Our Story", href: "#story" },
  { label: "Meet Us", href: "#practitioner" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled
            ? "glass shadow-lg py-3"
            : "bg-transparent py-5"
        }`}
        style={{
          backgroundColor: scrolled ? "rgba(250,249,247,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
        }}
      >
        <div className="container-xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span
              className="font-playfair text-2xl font-bold tracking-tight transition-colors duration-200"
              style={{ color: scrolled ? "var(--color-primary)" : "white" }}
            >
              Veya
            </span>
            <span
              className="font-inter text-xs font-medium tracking-[0.2em] uppercase transition-colors duration-200"
              style={{ color: scrolled ? "var(--color-accent)" : "rgba(255,255,255,0.8)" }}
            >
              Aesthetic Clinic
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className={`font-inter font-medium text-sm tracking-wide transition-colors duration-200 hover:opacity-100 ${
                  scrolled ? "opacity-70 hover:text-primary" : "opacity-80 text-white hover:opacity-100"
                }`}
                style={{ color: scrolled ? "var(--color-text)" : undefined }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href="#cta"
              onClick={(e) => { e.preventDefault(); handleNavClick("#cta"); }}
              className={`font-inter font-medium text-sm px-6 py-3 rounded-full transition-all duration-300 ${
                scrolled
                  ? "bg-primary text-white hover:shadow-lg"
                  : "bg-white/20 backdrop-blur-sm text-white border border-white/40 hover:bg-white/30"
              }`}
              style={scrolled ? { backgroundColor: "var(--color-primary)" } : {}}
            >
              Book Consultation
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 rounded-lg transition-colors duration-200"
            style={{ color: scrolled ? "var(--color-primary)" : "white" }}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 md:hidden"
            style={{ backgroundColor: "var(--color-background)" }}
          >
            <div className="flex flex-col h-full pt-24 px-8 pb-10">
              <nav className="flex flex-col gap-2 flex-1">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.label}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    onClick={() => handleNavClick(link.href)}
                    className="flex items-center justify-between py-4 border-b font-inter font-medium text-lg text-left"
                    style={{
                      color: "var(--color-text)",
                      borderColor: "var(--color-surface)",
                    }}
                  >
                    {link.label}
                    <ChevronRight size={18} style={{ color: "var(--color-accent)" }} />
                  </motion.button>
                ))}
              </nav>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
              >
                <button
                  onClick={() => handleNavClick("#cta")}
                  className="btn-primary w-full justify-center"
                >
                  Book Consultation
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
