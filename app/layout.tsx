import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ahmad Anwer — Shopify & WordPress Developer",
  description:
    "Custom Shopify and WordPress development for brands, businesses, and agencies that care about speed, detail, and growth.",
  metadataBase: new URL("https://ahmadanwer.com"),
  openGraph: {
    title: "Ahmad Anwer — Shopify & WordPress Developer",
    description:
      "Custom Shopify and WordPress development for brands, businesses, and agencies.",
    url: "https://ahmadanwer.com",
    siteName: "Ahmad Anwer",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f1e9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
