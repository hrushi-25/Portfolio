import type { Metadata } from "next";
import "./globals.css";
import ScrollProgress from "../components/ui/ScrollProgress";
import Navbar from "../components/layouts/Navbar";
import Footer from "../components/layouts/Footer";

export const metadata: Metadata = {
  title: "Hrishikesh Rathod — Founder & AI Solutions Engineer | NeuraSpark Agency",
  description: "Personal portfolio of Hrishikesh Rathod — Founder of NeuraSpark Agency and AI Solutions Engineer. Delivering AI assistants, automation systems, and full-stack web applications.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lexend:wght@200;300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="relative min-h-screen bg-[#030906] text-[#e8f5ee] font-sans antialiased selection:bg-emerald-500/30 selection:text-emerald-200 overflow-x-hidden">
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