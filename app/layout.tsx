import "./globals.css";
import type { Metadata, Viewport } from "next";
import Navbar from "@/components/Navbar";
import PwaRegister from "@/components/PwaRegister";
import PwaInstallPrompt from "@/components/PwaInstallPrompt";
import MobileBottomNav from "@/components/MobileBottomNav";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";
import ScrollToTop from "./ScrollToTop";
import PromoSection from "@/components/PromoSection";

import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "React Commerce",
  description: "Fresh  ecommerce marketplace",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#22c55e",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <PromoSection />
        <Navbar />
        <PwaRegister />
        <PwaInstallPrompt />
        <ScrollToTop />

        {children}

        <Toaster position="top-center" />
        <MobileBottomNav />
        <Footer />
      </body>
    </html>
  );
}