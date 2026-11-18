"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Terminal,
  FileText,
  Github,
  Linkedin,
  Cpu,
  Layers,
  Activity,
  ShieldCheck,
  Zap,
} from "lucide-react";
import SylvaCanvas from "./SylvaCanvas";

export interface SylvaHeroProps {
  variant?: "living-green" | string;
  headingFont?: string;
  bodyFont?: string;
  headingWeight?: string | number;
  bodyWeight?: string | number;
  primaryColor?: string;
  headingSize?: number;
  bodySize?: number;
  headingLetterSpacing?: number;
  className?: string;
}

export function SylvaHero({
  variant = "living-green",
  headingFont = "lexend",
  bodyFont = "lexend",
  headingWeight = "300",
  bodyWeight = "300",
  primaryColor = "#ffffff",
  headingSize = 63,
  bodySize = 16.5,
  headingLetterSpacing = -0.006,
  className = "",
}: SylvaHeroProps) {
  const [activeTelemetry, setActiveTelemetry] = useState<"ethos" | "hardware" | "identity">("identity");

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className={`relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-24 pb-16 px-4 md:px-8 lg:px-12 ${className}`}>
      {/* BACKGROUND THREE.JS CANVAS */}
      <SylvaCanvas particleCount={950} interactive={true} />

      {/* FOREGROUND HERO CONTENT */}
      <div className="relative z-10 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* LEFT COLUMN: EDITORIAL IDENTITY & CTAs (7 COLS) */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          {/* Top Status Capsule */}
          <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-emerald-950/50 border border-emerald-500/25 backdrop-blur-md mb-6 w-fit shadow-[0_0_20px_rgba(16,185,129,0.15)]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs uppercase tracking-widest text-emerald-300 font-medium">
              SYLVA // LIVING GREEN ARCHITECTURE
            </span>
            <span className="text-emerald-500/40 text-xs">•</span>
            <span className="text-xs text-emerald-400/80 font-mono tracking-tight">
              NODE: MUMBAI [19.08° N, 72.88° E]
            </span>
          </div>

          {/* Heading with configured Lexend style */}
          <div className="mb-4">
            <p className="text-xs md:text-sm font-mono tracking-[0.25em] text-emerald-400/90 uppercase mb-2 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              Founder &amp; AI Solutions Engineer &bull; NeuraSpark Agency
            </p>

            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[63px] leading-[1.05] tracking-tight font-light"
              style={{
                color: primaryColor,
                fontWeight: Number(headingWeight) || 300,
                letterSpacing: `${headingLetterSpacing}em`,
              }}
            >
              HRISHIKESH <br />
              <span className="font-normal bg-gradient-to-r from-white via-emerald-100 to-emerald-400 bg-clip-text text-transparent">
                RATHOD
              </span>
            </h1>
          </div>

          {/* Editorial Tagline / Body Copy */}
          <p
            className="text-gray-300/90 max-w-2xl mb-8 leading-relaxed font-light"
            style={{
              fontSize: `${bodySize}px`,
              fontWeight: Number(bodyWeight) || 300,
            }}
          >
            Founder &amp; AI Solutions Engineer delivering intelligent <span className="text-emerald-300 font-normal">AI assistants</span>, <span className="text-emerald-300 font-normal">automation systems</span>, and <span className="text-emerald-300 font-normal">full-stack web applications</span> using React.js, Python, Flask/FastAPI, REST APIs, and scalable SQL architectures.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <button
              onClick={() => scrollToSection("projects")}
              className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 text-white font-medium text-sm shadow-[0_0_30px_rgba(16,185,129,0.35)] hover:shadow-[0_0_40px_rgba(16,185,129,0.55)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Explore Ecosystem</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#062015]/80 hover:bg-[#093020] border border-emerald-500/30 text-emerald-200 hover:text-white font-medium text-sm backdrop-blur-md transition-all duration-300 hover:border-emerald-400/60"
            >
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span>Initialize Contact</span>
            </button>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white text-sm transition-all duration-300"
              title="Download Technical CV"
            >
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>Resume</span>
            </a>
          </div>

          {/* Quick Live Telemetry Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-emerald-500/15 max-w-2xl">
            <div className="flex flex-col">
              <span className="text-xs font-mono text-emerald-400/70 uppercase">Core Systems</span>
              <span className="text-lg font-semibold text-white">4 Deployed</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-mono text-emerald-400/70 uppercase">Inference Time</span>
              <span className="text-lg font-semibold text-white">&lt; 20ms</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-mono text-emerald-400/70 uppercase">Efficiency</span>
              <span className="text-lg font-semibold text-emerald-400">99.4%</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-mono text-emerald-400/70 uppercase">Status</span>
              <span className="text-lg font-semibold text-emerald-300 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Active
              </span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: INTERACTIVE SYLVA CARDS COMPOSITION (5 COLS) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative flex flex-col items-center justify-center min-h-[460px]"
        >
          {/* Card Switching Tabs for Mobile & Quick Toggle */}
          <div className="flex items-center gap-2 mb-4 p-1 rounded-xl bg-emerald-950/60 border border-emerald-500/20 backdrop-blur-md text-xs font-mono">
            <button
              onClick={() => setActiveTelemetry("identity")}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTelemetry === "identity"
                  ? "bg-emerald-500 text-black font-semibold shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                  : "text-emerald-300/70 hover:text-white"
              }`}
            >
              Identity
            </button>
            <button
              onClick={() => setActiveTelemetry("ethos")}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTelemetry === "ethos"
                  ? "bg-emerald-500 text-black font-semibold shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                  : "text-emerald-300/70 hover:text-white"
              }`}
            >
              Ethos Card
            </button>
            <button
              onClick={() => setActiveTelemetry("hardware")}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTelemetry === "hardware"
                  ? "bg-emerald-500 text-black font-semibold shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                  : "text-emerald-300/70 hover:text-white"
              }`}
            >
              EcoStove Node
            </button>
          </div>

          {/* MAIN DISPLAY CONTAINER */}
          <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl p-1 bg-gradient-to-b from-emerald-500/30 via-emerald-500/10 to-transparent shadow-[0_0_50px_rgba(16,185,129,0.15)] group">
            
            {/* Ambient Background Aura */}
            <div className="absolute -inset-4 bg-emerald-500/15 rounded-3xl blur-2xl -z-10 group-hover:bg-emerald-500/25 transition-all duration-700" />

            <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#04140b]/90 border border-emerald-500/30 backdrop-blur-xl flex flex-col justify-between p-6">
              
              {/* VIEW 1: IDENTITY BIO-ORB CARD */}
              {activeTelemetry === "identity" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full flex flex-col justify-between"
                >
                  {/* Top Bar */}
                  <div className="flex items-center justify-between pb-4 border-b border-emerald-500/20">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-mono uppercase tracking-wider text-emerald-300">
                        VERIFIED ARCHITECT
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-emerald-400/60">ID: HR-2026</span>
                  </div>

                  {/* Center Profile Image in Glowing Organic Frame */}
                  <div className="relative my-auto flex flex-col items-center">
                    <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-full p-1.5 bg-gradient-to-tr from-emerald-500 via-teal-400 to-lime-300 shadow-[0_0_40px_rgba(16,185,129,0.4)] animate-pulse">
                      <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#020a05] bg-[#020a05]">
                        <Image
                          src="/hrishi.jpg"
                          alt="Hrishikesh Rathod"
                          width={400}
                          height={400}
                          className="w-full h-full object-cover object-top scale-105"
                          priority
                        />
                      </div>
                    </div>

                    <div className="mt-4 text-center">
                      <h3 className="text-xl font-medium text-white tracking-tight">Hrishikesh Rathod</h3>
                      <p className="text-xs text-emerald-300 font-mono mt-1">Founder &amp; AI Solutions Engineer</p>
                    </div>
                  </div>

                  {/* Bottom Stats Grid */}
                  <div className="pt-4 border-t border-emerald-500/20 grid grid-cols-2 gap-2 text-xs font-mono">
                    <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/15">
                      <p className="text-emerald-400/60 text-[10px] uppercase">Agency</p>
                      <p className="text-emerald-200 font-medium truncate">NeuraSpark Agency</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/15">
                      <p className="text-emerald-400/60 text-[10px] uppercase">Education</p>
                      <p className="text-emerald-300 font-medium">B.E. IT &bull; CGPA 7.0</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* VIEW 2: SYLVA ETHOS CARD (card-ethos.jpg) */}
              {activeTelemetry === "ethos" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full flex flex-col justify-between"
                >
                  <div className="relative w-full h-48 rounded-xl overflow-hidden border border-emerald-500/30 mb-4">
                    <Image
                      src="/landing-pages/inner-green-assets/card-ethos.jpg"
                      alt="Sylva Ethos"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#04140b] via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-3 text-[11px] font-mono px-2 py-0.5 rounded bg-black/60 text-emerald-300 border border-emerald-500/30 backdrop-blur-sm">
                      SPEC // ETHOS-01
                    </span>
                  </div>

                  <div>
                    <h4 className="text-lg font-medium text-white mb-1.5 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-emerald-400" />
                      Living Architecture Ethos
                    </h4>
                    <p className="text-xs text-gray-300/80 leading-relaxed font-light">
                      Software engineered as a symbiotic organism: deterministic core stability, fluid asynchronous pipelines, minimal computational entropy, and regenerative UX aesthetics.
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-xs font-mono space-y-1 mt-4">
                    <div className="flex justify-between text-emerald-300/80">
                      <span>Carbon Footprint:</span>
                      <span className="text-emerald-400 font-semibold">Minimal &bull; Optimized</span>
                    </div>
                    <div className="flex justify-between text-emerald-300/80">
                      <span>Architecture:</span>
                      <span className="text-white font-semibold">Decoupled &bull; Modular</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* VIEW 3: SUSTAINABLE ECOSTOVE COMPUTE (card-ecostove.jpg) */}
              {activeTelemetry === "hardware" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full flex flex-col justify-between"
                >
                  <div className="relative w-full h-48 rounded-xl overflow-hidden border border-emerald-500/30 mb-4">
                    <Image
                      src="/landing-pages/inner-green-assets/card-ecostove.jpg"
                      alt="EcoStove Compute System"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#04140b] via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-3 text-[11px] font-mono px-2 py-0.5 rounded bg-black/60 text-emerald-300 border border-emerald-500/30 backdrop-blur-sm">
                      HARDWARE // ECO-STOVE
                    </span>
                  </div>

                  <div>
                    <h4 className="text-lg font-medium text-white mb-1.5 flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-emerald-400" />
                      Sustainable Inference Engine
                    </h4>
                    <p className="text-xs text-gray-300/80 leading-relaxed font-light">
                      High-throughput compute tuned for low thermal output. Leveraging quantized embeddings, vector caching, and Next.js edge caching for maximum performance.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs font-mono mt-4">
                    <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/20">
                      <span className="text-emerald-400/60 text-[10px]">THROUGHPUT</span>
                      <p className="text-emerald-300 font-semibold">4.8k req/sec</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/20">
                      <span className="text-emerald-400/60 text-[10px]">EFFICIENCY INDEX</span>
                      <p className="text-emerald-400 font-semibold">99.4%</p>
                    </div>
                  </div>
                </motion.div>
              )}

            </div>
          </div>

          {/* Social Micro-Dock Below Card */}
          <div className="flex items-center gap-3 mt-4">
            <a
              href="https://github.com/hrushi-25"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-emerald-300 hover:text-white hover:border-emerald-400 hover:bg-emerald-900/40 transition-all duration-300 hover:scale-110"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href="https://www.linkedin.com/in/hrishikesh-rathod-060328320"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-emerald-300 hover:text-white hover:border-emerald-400 hover:bg-emerald-900/40 transition-all duration-300 hover:scale-110"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <div className="px-3 py-1.5 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-xs font-mono text-emerald-400/80 flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              <span>SYLVA RUNTIME: OK</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default SylvaHero;
