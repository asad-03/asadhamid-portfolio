import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Asad Hamid — Shopify & WordPress Developer",
  description:
    "Custom Shopify and WordPress development for brands, businesses, and agencies that care about speed, detail, and growth.",
  metadataBase: new URL("https://asadhamid.co"),
  openGraph: {
    title: "Asad Hamid — Shopify & WordPress Developer",
    description:
      "Custom Shopify and WordPress development for brands, businesses, and agencies.",
    url: "https://asadhamid.co",
    siteName: "Asad Hamid",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f0e8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
