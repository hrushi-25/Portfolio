"use client";

import React, { useEffect, useState } from "react";
import { Terminal, ShieldCheck, Heart, Sparkles, ArrowUp } from "lucide-react";

export default function Footer() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-emerald-500/20 bg-[#020b06]/95 py-12 px-4 md:px-8 text-xs font-mono text-gray-400">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left: Identity & Revision */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <div className="flex items-center gap-2 text-white font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>HRISHIKESH RATHOD</span>
            <span className="text-emerald-500/40">•</span>
            <span className="text-emerald-400">SYLVA LIVING GREEN</span>
          </div>
          <p className="text-[11px] text-gray-500">
            Source Revision: <span className="text-emerald-400/80">SHA-256 05f359ce157a</span> &bull; Runtime: Next.js 16 + Three.js
          </p>
        </div>

        {/* Center: Live Telemetry */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] px-4 py-2 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-emerald-300">
          <span>NODE: MUMBAI [19.08° N, 72.88° E]</span>
          <span className="text-emerald-500/40">&bull;</span>
          <span>IST CLOCK: {time || "SYNCING..."}</span>
          <span className="text-emerald-500/40">&bull;</span>
          <span className="text-emerald-400 font-semibold">STATUS: NOMINAL</span>
        </div>

        {/* Right: Scroll to top & Copyright */}
        <div className="flex items-center gap-4">
          <span className="text-[11px] text-gray-500">
            &copy; {new Date().getFullYear()} Hrishikesh Rathod.
          </span>
          <button
            onClick={scrollToTop}
            className="p-2 rounded-xl bg-emerald-950/60 border border-emerald-500/25 text-emerald-300 hover:text-white hover:border-emerald-400 hover:bg-emerald-900/40 transition"
            title="Return to Zenith"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
