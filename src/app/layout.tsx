import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageContext";

export const metadata: Metadata = {
  title: "ScamSathi AI | Digital Scam Awareness & Incident Prep",
  description:
    "Evidence-grounded Indian digital scam awareness and incident-preparation assistant powered by multimodal Gemini AI. Spot deceptive patterns and prepare official 1930 reports.",
  keywords: [
    "ScamSathi",
    "Cybercrime India",
    "1930 helpline",
    "UPI fraud detection",
    "KYC scam alert",
    "Digital safety educator",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="cyber-bg antialiased selection:bg-accent-blue/30 selection:text-accent-cyan">
        <LanguageProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
              {children}
            </main>
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
