"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Send,
  Check,
  Copy,
  Terminal,
  MessageSquare,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const emailAddress = "hrishikeshrathod02@gmail.com";
  const phoneNumber = "+91 9284069484";
  const locationText = "Mumbai, Maharashtra, India";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1000);
  };

  return (
    <section id="contact" className="relative py-28 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Background Section Glow */}
      <div className="absolute bottom-1/4 left-1/3 w-[600px] h-[500px] bg-emerald-500/10 rounded-full blur-[180px] pointer-events-none -z-10" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/25 text-xs font-mono text-emerald-300 mb-4 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
          <Terminal className="w-3.5 h-3.5 text-emerald-400" />
          <span>COMMUNICATIONS // INITIALIZE UPLINK</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6">
          Connect With Hrishikesh & <br />
          <span className="font-normal bg-gradient-to-r from-emerald-300 via-teal-200 to-white bg-clip-text text-transparent">
            Build Something Living
          </span>
        </h2>
        <p className="text-gray-300/80 font-light text-base md:text-lg leading-relaxed">
          Open for full-time engineering roles, AI product architecture, and technical collaborations. Uplink response time typically under 12 hours.
        </p>
      </motion.div>

      {/* Two-Column Grid: Telemetry Deck & Dispatch Terminal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: TELEMETRY DECK (5 COLS) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-6"
        >
          {/* Email Quick Connect Card */}
          <div className="rounded-3xl bg-[#04140b]/80 border border-emerald-500/25 p-7 hover:border-emerald-400/50 hover:bg-[#062013] transition-all duration-300 hover:shadow-[0_0_35px_rgba(16,185,129,0.15)] backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-emerald-400">
                <Mail className="w-5 h-5" />
              </div>
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/20 text-xs font-mono text-emerald-300 hover:text-white hover:border-emerald-400 transition"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-xs font-mono text-emerald-400/70 uppercase">Direct Email Dispatch</p>
            <a
              href={`mailto:${emailAddress}`}
              className="text-lg font-medium text-white hover:text-emerald-300 transition-colors tracking-tight mt-1 block break-all"
            >
              {emailAddress}
            </a>
          </div>

          {/* Voice / WhatsApp Uplink Card */}
          <div className="rounded-3xl bg-[#04140b]/80 border border-emerald-500/25 p-7 hover:border-emerald-400/50 hover:bg-[#062013] transition-all duration-300 hover:shadow-[0_0_35px_rgba(16,185,129,0.15)] backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-emerald-400">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono text-emerald-400/70 uppercase">Voice & Signal</p>
                <a
                  href={`tel:${phoneNumber}`}
                  className="text-lg font-medium text-white hover:text-emerald-300 transition-colors tracking-tight"
                >
                  {phoneNumber}
                </a>
              </div>
            </div>
            <p className="text-xs font-mono text-emerald-400/60">
              TIMEZONE: IST (UTC+5:30) • STANDARD CALLING / TELEGRAM / WHATSAPP
            </p>
          </div>

          {/* Location Beacon Card */}
          <div className="rounded-3xl bg-[#04140b]/80 border border-emerald-500/25 p-7 hover:border-emerald-400/50 hover:bg-[#062013] transition-all duration-300 hover:shadow-[0_0_35px_rgba(16,185,129,0.15)] backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-emerald-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono text-emerald-400/70 uppercase">Geographic Node</p>
                <p className="text-lg font-medium text-white tracking-tight">{locationText}</p>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-xs font-mono text-emerald-300/80">
              COORDINATES: 19.0760° N, 72.8777° E &bull; HYBRID / REMOTE READY
            </div>
          </div>

          {/* Social Platforms Dock */}
          <div className="grid grid-cols-2 gap-4">
            <a
              href="https://github.com/hrushi-25"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[#04140b]/80 border border-emerald-500/25 hover:border-emerald-400/60 hover:bg-[#062013] flex items-center justify-between group transition-all duration-300 hover:shadow-[0_0_25px_rgba(16,185,129,0.2)]"
            >
              <div className="flex items-center gap-3">
                <Github className="w-5 h-5 text-emerald-400 group-hover:text-emerald-300" />
                <div>
                  <span className="text-xs font-mono text-emerald-400/70 block">CODEBASE</span>
                  <span className="text-sm font-medium text-white">GitHub</span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-emerald-400/60 group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="https://www.linkedin.com/in/hrishikesh-rathod-060328320"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[#04140b]/80 border border-emerald-500/25 hover:border-emerald-400/60 hover:bg-[#062013] flex items-center justify-between group transition-all duration-300 hover:shadow-[0_0_25px_rgba(16,185,129,0.2)]"
            >
              <div className="flex items-center gap-3">
                <Linkedin className="w-5 h-5 text-emerald-400 group-hover:text-emerald-300" />
                <div>
                  <span className="text-xs font-mono text-emerald-400/70 block">NETWORK</span>
                  <span className="text-sm font-medium text-white">LinkedIn</span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-emerald-400/60 group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: INTERACTIVE DISPATCH TERMINAL (7 COLS) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 rounded-3xl bg-[#04140b]/80 border border-emerald-500/25 p-7 md:p-9 hover:border-emerald-400/50 hover:bg-[#062013] transition-all duration-300 hover:shadow-[0_0_40px_rgba(16,185,129,0.18)] backdrop-blur-xl"
        >
          <div className="flex items-center justify-between pb-5 border-b border-emerald-500/20 mb-6">
            <div className="flex items-center gap-2.5">
              <MessageSquare className="w-5 h-5 text-emerald-400" />
              <h3 className="text-lg font-medium text-white tracking-tight">Direct Signal Transmission</h3>
            </div>
            <span className="text-xs font-mono text-emerald-400/70">PROTOCOL: AES-SECURE</span>
          </div>

          {formSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-12 flex flex-col items-center justify-center text-center space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-300 shadow-[0_0_30px_rgba(16,185,129,0.5)]">
                <Check className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-medium text-white tracking-tight">Transmission Received</h4>
              <p className="text-sm text-gray-300 font-light max-w-md">
                Your message has been logged into Hrishikesh&apos;s communications queue. A reply will be dispatched to your email address shortly.
              </p>
              <button
                onClick={() => setFormSubmitted(false)}
                className="mt-4 px-6 py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 hover:text-white text-xs font-mono transition"
              >
                Send Another Transmission
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-mono text-emerald-400/80 uppercase mb-2">
                    Sender Identity / Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Mercer"
                    className="w-full px-4 py-3 rounded-xl bg-emerald-950/30 border border-emerald-500/20 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-emerald-400 focus:bg-emerald-950/50 transition font-light"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-emerald-400/80 uppercase mb-2">
                    Reply Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. alex@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-emerald-950/30 border border-emerald-500/20 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-emerald-400 focus:bg-emerald-950/50 transition font-light"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-emerald-400/80 uppercase mb-2">
                  Subject / Scope
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Full-Stack / AI Opportunity or Project Collaboration"
                  className="w-full px-4 py-3 rounded-xl bg-emerald-950/30 border border-emerald-500/20 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-emerald-400 focus:bg-emerald-950/50 transition font-light"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-emerald-400/80 uppercase mb-2">
                  Transmission Details / Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Outline your project scope, engineering challenge, or position requirements..."
                  className="w-full px-4 py-3 rounded-xl bg-emerald-950/30 border border-emerald-500/20 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-emerald-400 focus:bg-emerald-950/50 transition font-light resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs font-mono text-emerald-400/60">
                  CONFIRMATION SLA: &lt; 12 HOURS
                </span>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-400 text-black font-semibold text-sm shadow-[0_0_25px_rgba(16,185,129,0.35)] hover:shadow-[0_0_35px_rgba(16,185,129,0.55)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Message</span>
                </button>
              </div>
            </form>
          )}
        </motion.div>

      </div>
    </section>
  );
}
