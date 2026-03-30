import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Concrete Ranch Rail Fence — Florida's Authorized Distributor",
    template: "%s | Concrete Ranch Rail Fence Florida",
  },
  description:
    "Precast concrete ranch rail fence with authentic wood-grain texture. Zero maintenance, 40+ year lifespan, immune to fire, termites, and rot. Florida distributor — wholesale and contractor pricing.",
  keywords: [
    "concrete ranch rail fence",
    "concrete fence Florida",
    "precast concrete fence",
    "concrete split rail fence",
    "maintenance free fence",
    "concrete farm fence Florida",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Concrete Ranch Rail Fence — Florida",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
