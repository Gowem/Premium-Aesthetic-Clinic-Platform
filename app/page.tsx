import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import ClinicStory from "@/components/ClinicStory";
import Treatments from "@/components/Treatments";
import WhyChooseUs from "@/components/WhyChooseUs";
import MeetPractitioner from "@/components/MeetPractitioner";
import BeforeAfter from "@/components/BeforeAfter";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Veya Aesthetic Clinic | Naturally Radiant Skin — Expert-Led Care",
  description:
    "Veya Aesthetic Clinic provides personalised, evidence-based aesthetic treatments including HydraFacial, Laser Rejuvenation, Botox, Dermal Fillers, and more. Book your complimentary Skin Confidence Consultation in London.",
};

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Trust />
      <ClinicStory />
      <Treatments />
      <WhyChooseUs />
      <MeetPractitioner />
      <BeforeAfter />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
