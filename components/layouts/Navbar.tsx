"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Github,
  Linkedin,
  FileText,
  Sparkles,
  Menu,
  X,
  Terminal,
  Leaf,
  Layers,
  Cpu,
  GitBranch,
  Award,
} from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [active, setActive] = useState<string>("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      if (!isHome) return;
      const sections = ["ethos", "projects", "skills", "experience", "certifications", "contact"];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const id of sections) {
        const section = document.getElementById(id);
        if (!section) continue;

        const top = section.offsetTop;
        const height = section.offsetHeight;

        if (scrollPosition >= top && scrollPosition < top + height) {
          setActive(id);
          return;
        }
      }
      if (window.scrollY < 300) {
        setActive("hero");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const navLinks = [
    { id: "ethos", label: "Ethos", href: "/#ethos" },
    { id: "projects", label: "Ecosystem", href: "/#projects" },
    { id: "skills", label: "Stack", href: "/#skills" },
    { id: "experience", label: "Chronology", href: "/#experience" },
    { id: "certifications", label: "Credentials", href: "/#certifications" },
    { id: "contact", label: "Contact", href: "/#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-3 sm:p-5 pointer-events-none">
      <motion.div
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto w-full max-w-6xl flex items-center justify-between px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl transition-all duration-300 ${scrolled
            ? "bg-[#03130a]/85 backdrop-blur-xl border border-emerald-500/30 shadow-[0_15px_40px_rgba(0,0,0,0.6)]"
            : "bg-[#03130a]/65 backdrop-blur-lg border border-emerald-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
          }`}
      >
        {/* Brand Monogram */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 p-[1px] shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            <div className="w-full h-full rounded-[11px] bg-[#020b06] flex items-center justify-center font-mono font-bold text-xs text-emerald-300 group-hover:text-white transition">
              HR
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold tracking-wider text-white group-hover:text-emerald-300 transition-colors uppercase font-mono">
              Hrishikesh
            </span>
            <span className="text-[10px] font-mono text-emerald-400/80 -mt-0.5">
              SYLVA // LIVING GREEN
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((item) => {
            const isActive = isHome && active === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`relative px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 ${isActive
                    ? "text-emerald-300 font-semibold bg-emerald-950/60 border border-emerald-500/30 shadow-[0_0_12px_rgba(16,185,129,0.2)]"
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Dock */}
        <div className="hidden sm:flex items-center gap-2.5">
          <a
            href="https://github.com/hrushi-25"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl bg-emerald-950/50 border border-emerald-500/20 text-emerald-300 hover:text-white hover:border-emerald-400 hover:bg-emerald-900/40 transition"
            title="GitHub Codebase"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href="https://www.linkedin.com/in/hrishikesh-rathod-060328320"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl bg-emerald-950/50 border border-emerald-500/20 text-emerald-300 hover:text-white hover:border-emerald-400 hover:bg-emerald-900/40 transition"
            title="LinkedIn Network"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500 hover:text-black border border-emerald-500/30 text-emerald-300 text-xs font-mono font-medium transition shadow-sm"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl bg-emerald-950/60 border border-emerald-500/25 text-emerald-300 hover:text-white transition"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </motion.div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto md:hidden fixed top-20 left-4 right-4 rounded-2xl bg-[#03130a]/95 border border-emerald-500/30 backdrop-blur-2xl p-5 shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-50 flex flex-col gap-3 font-mono text-sm"
          >
            {navLinks.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl text-gray-200 hover:text-white hover:bg-emerald-950/60 hover:border hover:border-emerald-500/30 transition flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span className="text-xs text-emerald-400">&bull;</span>
              </Link>
            ))}

            <div className="pt-3 border-t border-emerald-500/20 flex items-center justify-between gap-3">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-xl bg-emerald-500 text-black font-semibold text-xs flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4" />
                <span>View Resume</span>
              </a>
              <a
                href="https://github.com/hrushi-25"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-500/20 text-emerald-300"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/hrishikesh-rathod-060328320"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-500/20 text-emerald-300"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
