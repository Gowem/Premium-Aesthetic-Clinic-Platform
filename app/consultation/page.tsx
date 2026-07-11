import type { Metadata } from "next";
import LandingPage from "./LandingPage";

export const metadata: Metadata = {
  title: "Book Your Free Skin Confidence Consultation | Veya Aesthetic Clinic",
  description:
    "Not sure what your skin actually needs? Book a free, no-obligation Skin Confidence Consultation at Veya Aesthetic Clinic. Get a personalised skin assessment and honest expert advice.",
  robots: "noindex, nofollow",
};

export default function ConsultationPage() {
  return <LandingPage />;
}
