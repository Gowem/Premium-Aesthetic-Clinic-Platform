import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Veya Aesthetic Clinic | Expert-Led Skin Care & Aesthetic Treatments",
  description:
    "Veya Aesthetic Clinic offers personalised, evidence-based aesthetic treatments including HydraFacial, Laser Rejuvenation, Botox, Dermal Fillers, and more. Book your complimentary Skin Confidence Consultation today.",
  keywords:
    "aesthetic clinic, skin care, HydraFacial, Botox, Dermal Fillers, laser rejuvenation, microneedling, chemical peels, skin consultation, natural results",
  authors: [{ name: "Veya Aesthetic Clinic" }],
  openGraph: {
    title: "Veya Aesthetic Clinic | Naturally Radiant Skin",
    description:
      "Expert-led aesthetic care designed around you. Book a complimentary Skin Confidence Consultation.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
