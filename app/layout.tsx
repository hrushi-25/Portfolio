import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ScrollProgress from "../components/ui/ScrollProgress";
import Navbar from "../components/layouts/Navbar";
import Footer from "../components/layouts/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hrishikesh Rathod | Portfolio",
  description: "Personal portfolio of Hrishikesh Rathod",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="relative min-h-screen bg-[#020617] text-[#F8FAFC] overflow-x-hidden">

        {/* Global Background Glows */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute top-[-200px] right-[-200px] w-[600px] h-[600px] bg-[#3B82F6] rounded-full blur-[180px] opacity-30 animate-pulse" />
          <div className="absolute bottom-[-200px] left-[-200px] w-[600px] h-[600px] bg-[#A855F7] rounded-full blur-[180px] opacity-30 animate-pulse" />
        </div>

        <ScrollProgress />
        <Navbar />

        <main className="relative z-10">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}