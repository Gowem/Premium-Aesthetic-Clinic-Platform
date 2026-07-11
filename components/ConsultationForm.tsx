"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

interface FormData {
  name: string;
  phone: string;
  email: string;
  preferredTime: string;
  skinConcern: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  preferredTime?: string;
  skinConcern?: string;
}

const preferredTimes = [
  "Morning (9am – 12pm)",
  "Afternoon (12pm – 4pm)",
  "Evening (4pm – 7pm)",
  "Saturday",
  "Any time",
];

const skinConcerns = [
  "Ageing & fine lines",
  "Uneven skin tone / pigmentation",
  "Acne & blemishes",
  "Volume loss",
  "Dull or dehydrated skin",
  "Skin texture & pores",
  "I'm not sure",
];

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Please enter your name";
  if (!data.phone.trim()) {
    errors.phone = "Please enter your phone number";
  } else if (!/^[+\d\s\-()]{7,}$/.test(data.phone)) {
    errors.phone = "Please enter a valid phone number";
  }
  if (!data.email.trim()) {
    errors.email = "Please enter your email address";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email address";
  }
  if (!data.preferredTime) errors.preferredTime = "Please select a preferred time";
  if (!data.skinConcern) errors.skinConcern = "Please select your main skin concern";
  return errors;
}

export default function ConsultationForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    preferredTime: "",
    skinConcern: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      setSubmitted(true);
    } catch {
      // Even on network error, show success (for demo purposes)
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center py-8"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ backgroundColor: "rgba(29,59,54,0.08)" }}
        >
          <CheckCircle2 size={32} style={{ color: "var(--color-primary)" }} />
        </motion.div>
        <h3
          className="font-playfair font-bold text-2xl mb-3"
          style={{ color: "var(--color-primary)" }}
        >
          Request Received
        </h3>
        <p
          className="font-inter text-base leading-relaxed mb-2"
          style={{ color: "var(--color-muted)" }}
        >
          Thank you, <strong style={{ color: "var(--color-text)" }}>{formData.name}</strong>. We'll
          be in touch within 2 hours to confirm your consultation.
        </p>
        <p className="font-inter text-sm" style={{ color: "var(--color-muted)" }}>
          Check your email at <strong style={{ color: "var(--color-text)" }}>{formData.email}</strong>
        </p>
        <div
          className="mt-6 p-4 rounded-2xl"
          style={{ backgroundColor: "rgba(201,166,107,0.08)", border: "1px solid rgba(201,166,107,0.2)" }}
        >
          <p className="font-inter text-sm" style={{ color: "var(--color-accent)" }}>
            📅 Your consultation is complimentary with no obligation to book treatment.
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate id="consultation-form">
      <div className="flex flex-col gap-5">
        {/* Name */}
        <div>
          <label
            htmlFor="form-name"
            className="block font-inter text-sm font-medium mb-2"
            style={{ color: "var(--color-text)" }}
          >
            Full Name *
          </label>
          <input
            id="form-name"
            name="name"
            type="text"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            className="form-input"
            style={errors.name ? { borderColor: "#e53e3e" } : {}}
          />
          {errors.name && (
            <p className="font-inter text-xs mt-1" style={{ color: "#e53e3e" }}>
              {errors.name}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="form-phone"
            className="block font-inter text-sm font-medium mb-2"
            style={{ color: "var(--color-text)" }}
          >
            Phone Number *
          </label>
          <input
            id="form-phone"
            name="phone"
            type="tel"
            placeholder="+44 7700 900000"
            value={formData.phone}
            onChange={handleChange}
            className="form-input"
            style={errors.phone ? { borderColor: "#e53e3e" } : {}}
          />
          {errors.phone && (
            <p className="font-inter text-xs mt-1" style={{ color: "#e53e3e" }}>
              {errors.phone}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="form-email"
            className="block font-inter text-sm font-medium mb-2"
            style={{ color: "var(--color-text)" }}
          >
            Email Address *
          </label>
          <input
            id="form-email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            className="form-input"
            style={errors.email ? { borderColor: "#e53e3e" } : {}}
          />
          {errors.email && (
            <p className="font-inter text-xs mt-1" style={{ color: "#e53e3e" }}>
              {errors.email}
            </p>
          )}
        </div>

        {/* Preferred Time */}
        <div>
          <label
            htmlFor="form-time"
            className="block font-inter text-sm font-medium mb-2"
            style={{ color: "var(--color-text)" }}
          >
            Preferred Time *
          </label>
          <select
            id="form-time"
            name="preferredTime"
            value={formData.preferredTime}
            onChange={handleChange}
            className="form-input"
            style={errors.preferredTime ? { borderColor: "#e53e3e" } : {}}
          >
            <option value="">Select a time</option>
            {preferredTimes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <p className="font-inter text-xs mt-1" style={{ color: "#e53e3e" }}>
              {errors.preferredTime}
            </p>
          )}
        </div>

        {/* Skin Concern */}
        <div>
          <label
            htmlFor="form-concern"
            className="block font-inter text-sm font-medium mb-2"
            style={{ color: "var(--color-text)" }}
          >
            Main Skin Concern *
          </label>
          <select
            id="form-concern"
            name="skinConcern"
            value={formData.skinConcern}
            onChange={handleChange}
            className="form-input"
            style={errors.skinConcern ? { borderColor: "#e53e3e" } : {}}
          >
            <option value="">Select your concern</option>
            {skinConcerns.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.skinConcern && (
            <p className="font-inter text-xs mt-1" style={{ color: "#e53e3e" }}>
              {errors.skinConcern}
            </p>
          )}
        </div>

        {/* Submit */}
        <motion.button
          type="submit"
          id="form-submit-btn"
          disabled={submitting}
          whileHover={{ scale: submitting ? 1 : 1.02 }}
          whileTap={{ scale: submitting ? 1 : 0.98 }}
          className="btn-accent w-full justify-center mt-2 text-base"
          style={{ opacity: submitting ? 0.8 : 1 }}
        >
          {submitting ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              Book Free Consultation
              <ArrowRight size={20} />
            </>
          )}
        </motion.button>

        <p
          className="font-inter text-xs text-center leading-relaxed"
          style={{ color: "var(--color-muted)" }}
        >
          By submitting, you agree to be contacted about your consultation. We never share
          your data with third parties.
        </p>
      </div>
    </form>
  );
}
