import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { portfolioConfig } from "@/config/portfolio";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const { personal } = portfolioConfig;

export const metadata: Metadata = {
  metadataBase: new URL(personal.siteUrl),
  title: {
    default: `${personal.fullName} — Where Logic Meets Grace`,
    template: `%s | ${personal.fullName}`,
  },
  description:
    "Personal portfolio of Bitra Sri Vyshnavi — Third-year Computer Science and Engineering student at Velagapudi Ramakrishna Siddhartha Engineering College, 13-year Kuchipudi classical dancer, and artist.",
  keywords: [
    "Bitra Sri Vyshnavi",
    "Kuchipudi dancer",
    "Computer Science Engineering",
    "Velagapudi Ramakrishna Siddhartha Engineering College",
    "Aspiring Software Engineer",
    "Indian classical dance",
    "Artist portfolio",
  ],
  authors: [{ name: personal.fullName }],
  creator: personal.fullName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: personal.siteUrl,
    siteName: personal.fullName,
    title: `${personal.fullName} — Where Logic Meets Grace`,
    description: personal.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${personal.fullName} — Where Logic Meets Grace`,
    description: personal.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#400F20",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${manrope.variable}`}
    >
      <body className="bg-ivory text-charcoal font-sans antialiased selection:bg-maroon selection:text-ivory">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
