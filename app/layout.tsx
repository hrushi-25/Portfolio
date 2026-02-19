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
    <html lang="en">
    <body className="min-h-screen bg-white text-black dark:bg-white dark:bg-black dark:text-white transition-colors duration-300">
    <ScrollProgress />
    <Navbar />
    {children}
  </body>
</html>
  );
}
