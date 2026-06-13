import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Aura Dental Atelier | Premium Cosmetic & Implant Dentistry NYC",
  description: "Experience world-class cosmetic, implant, and restorative dentistry at Aura Dental Atelier, Central Park. Bespoke care using state-of-the-art dental technology.",
  keywords: ["cosmetic dentist nyc", "dental implants new york", "veneers central park", "luxury dentist manhattan", "Aura Dental Atelier"],
  openGraph: {
    title: "Aura Dental Atelier | Premium Dentistry Central Park",
    description: "Bespoke dental artistry and state-of-the-art care in Manhattan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${outfit.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-travertine text-obsidian font-sans">
        <Navigation />
        <main className="flex-grow flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
