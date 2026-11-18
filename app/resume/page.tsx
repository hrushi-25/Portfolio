"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, FileText, ShieldCheck } from "lucide-react";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#030906] text-white flex flex-col items-center justify-center px-4 md:px-8 py-28 relative overflow-hidden">
      {/* Background Section Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-emerald-500/10 rounded-full blur-[170px] pointer-events-none -z-10" />

      <div className="max-w-4xl w-full mx-auto flex flex-col items-center text-center">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-950/60 border border-emerald-500/20 text-xs font-mono text-emerald-300 hover:text-white hover:border-emerald-400 mb-8 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Ecosystem</span>
        </Link>

        {/* Title */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/25 text-xs font-mono text-emerald-300 mb-4 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>DOCUMENT ARCHIVE // CURRICULUM VITAE</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-4">
          Hrishikesh Rathod — <br />
          <span className="font-normal bg-gradient-to-r from-emerald-300 via-teal-200 to-white bg-clip-text text-transparent">
            Technical Curriculum Vitae
          </span>
        </h1>

        <p className="text-gray-300/80 font-light max-w-xl text-base mb-10 leading-relaxed">
          Founder &amp; AI Solutions Engineer at NeuraSpark Agency. Experienced in delivering production AI assistants, automation systems, and full-stack web architectures using React.js, Python, Flask/FastAPI, and SQL databases.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-400 text-black font-semibold text-sm shadow-[0_0_25px_rgba(16,185,129,0.35)] hover:shadow-[0_0_35px_rgba(16,185,129,0.55)] transition-all hover:scale-105"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Open PDF in New Tab</span>
          </a>

          <a
            href="/resume.pdf"
            download="Hrishikesh_Rathod_Resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-950/60 hover:bg-[#062013] border border-emerald-500/30 text-emerald-300 hover:text-white font-medium text-sm transition-all hover:border-emerald-400"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF Copy</span>
          </a>
        </div>

        {/* Embedded Document Frame */}
        <div className="w-full max-w-3xl rounded-3xl overflow-hidden border border-emerald-500/30 bg-[#04140b] shadow-[0_0_50px_rgba(16,185,129,0.15)] p-2">
          <div className="w-full h-[650px] rounded-2xl overflow-hidden bg-black/40">
            <iframe
              src="/resume.pdf#toolbar=0"
              className="w-full h-full border-none"
              title="Hrishikesh Rathod Curriculum Vitae"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
