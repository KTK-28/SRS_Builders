import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import "./updates.css";
import "./master-plan.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SRS Build Ventures | Crafted for belonging",
  description:
    "Thoughtfully planned villas, plots, and apartment communities by SRS Build Ventures LLP across Jodhpur, Kuchaman, and Ajmer.",
  openGraph: {
    title: "SRS Build Ventures LLP | Crafted for belonging",
    description:
      "Explore RERA-registered residential villa and apartment communities across Jodhpur, Kuchaman, and Ajmer.",
    type: "website",
    locale: "en_IN",
    siteName: "SRS Build Ventures LLP",
  },
  twitter: {
    card: "summary_large_image",
    title: "SRS Build Ventures LLP | Crafted for belonging",
    description:
      "Thoughtfully planned homes and residential communities across Rajasthan.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
