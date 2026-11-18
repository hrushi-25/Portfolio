"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  Bot,
  FileText,
  CalendarCheck,
  CheckCircle2,
  ArrowUpRight,
  HeartPulse,
} from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: "AI & LLM" | "Full-Stack" | "Automation";
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  metrics: { label: string; value: string }[];
  github: string;
  status: string;
  icon: React.ElementType;
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const projects: Project[] = [
    {
      id: "health-assistant",
      title: "Health Assistance Web App",
      category: "AI & LLM",
      tagline: "AI-powered healthcare guidance chatbot with context-aware prompting",
      description:
        "An AI-powered healthcare assistant providing symptom-based guidance across 50+ medical conditions using context-aware LLM reasoning and session state tracking.",
      highlights: [
        "Built an AI-powered healthcare chatbot providing symptom-based guidance for 50+ medical conditions using LLM-based context aware prompting.",
        "Engineered multi-turn conversation handling with session-based context management, reducing response latency by 40%.",
        "Developed a secure RESTful backend with modular architecture and integrated prompt engineering for high response relevance.",
      ],
      tech: ["Python", "Flask", "LLM", "OpenRouter API", "REST APIs", "Context Management"],
      metrics: [
        { label: "Conditions Covered", value: "50+ Medical" },
        { label: "Latency Reduction", value: "40% Faster" },
      ],
      github: "https://github.com/hrushi-25",
      status: "AI HEALTHCARE ASSISTANT",
      icon: HeartPulse,
    },
    {
      id: "smart-doc-generator",
      title: "Smart Document Generator Using AI",
      category: "Automation",
      tagline: "Autonomous synthesis of structured reports, proposals & executive summaries",
      description:
        "AI-driven document production engine converting multi-turn conversational transcripts and unstructured raw inputs into publication-ready PDF and DOCX reports.",
      highlights: [
        "Developed an AI-driven system converting multi-turn conversations into structured reports, summaries, and proposals using LLMs.",
        "Built scalable REST APIs supporting document creation, retrieval, and export in PDF and DOCX formats.",
        "Designed a dynamic template engine enabling customizable document generation across multiple business use cases.",
      ],
      tech: ["Python", "Flask", "OpenAI API", "python-docx", "ReportLab", "PDF/DOCX Engine"],
      metrics: [
        { label: "Export Formats", value: "PDF & DOCX" },
        { label: "Architecture", value: "REST Template Engine" },
      ],
      github: "https://github.com/hrushi-25",
      status: "AI DOCUMENT GENERATOR",
      icon: FileText,
    },
    {
      id: "salon-booking-system",
      title: "Salon Appointment Booking System",
      category: "Full-Stack",
      tagline: "Commercial booking engine, role-based auth & business analytics",
      description:
        "Full-stack appointment management and operational platform built for salon businesses, featuring customer slot booking, staff shift coordination, and business intelligence.",
      highlights: [
        "Built a full-stack appointment management platform with role-based authentication for customers, staff, and administrators.",
        "Designed and optimized a relational database schema to efficiently manage appointments, services, and employee schedules.",
        "Implemented dynamic slot booking with real-time availability updates and an interactive admin dashboard for business analytics.",
      ],
      tech: ["Django", "JavaScript", "SQLite", "Relational Schema", "Role-Based Auth", "Admin Dashboard"],
      metrics: [
        { label: "Access Control", value: "Role-Based RBAC" },
        { label: "Slot Booking", value: "Real-Time Sync" },
      ],
      github: "https://github.com/hrushi-25/salon-appointment-management-",
      status: "FULL-STACK PRODUCTION SYSTEM",
      icon: CalendarCheck,
    },
  ];

  const categories = ["All", "AI & LLM", "Automation", "Full-Stack"];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-28 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Background Section Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-emerald-500/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/25 text-xs font-mono text-emerald-300 mb-4 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
          <Layers className="w-3.5 h-3.5 text-emerald-400" />
          <span>PORTFOLIO // FEATURED PROJECTS & SYSTEMS</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6">
          Featured Projects & <br />
          <span className="font-normal bg-gradient-to-r from-emerald-300 via-teal-200 to-white bg-clip-text text-transparent">
            AI-Driven Solutions
          </span>
        </h2>
        <p className="text-gray-300/80 font-light text-base md:text-lg leading-relaxed">
          Production full-stack platforms, LLM healthcare assistants, and autonomous document generation engines.
        </p>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-emerald-500 text-black font-semibold shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                  : "bg-[#04160d]/80 text-emerald-300/70 border border-emerald-500/20 hover:text-white hover:border-emerald-400/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group relative rounded-3xl bg-[#04140b]/80 border border-emerald-500/25 p-7 md:p-8 flex flex-col justify-between hover:border-emerald-400/60 hover:bg-[#062013] transition-all duration-300 hover:shadow-[0_0_40px_rgba(16,185,129,0.18)] backdrop-blur-xl"
              >
                <div>
                  {/* Top Status & Category Row */}
                  <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-emerald-500/15">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 group-hover:text-emerald-300 group-hover:scale-105 transition-all">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-widest block font-medium">
                          {project.status}
                        </span>
                        <span className="text-xs text-gray-400 font-mono">
                          SECTOR: {project.category}
                        </span>
                      </div>
                    </div>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-500/25 text-emerald-300 hover:text-white hover:bg-emerald-500 hover:text-black transition-all duration-300 hover:scale-110 shadow-sm"
                      title="Inspect GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-2xl font-medium text-white mb-2 tracking-tight group-hover:text-emerald-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-emerald-400/80 mb-4">
                    // {project.tagline}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-gray-300/85 leading-relaxed font-light mb-6">
                    {project.description}
                  </p>

                  {/* Feature Highlights */}
                  <div className="space-y-2.5 mb-6">
                    {project.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-gray-300 font-light leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-emerald-500/15 mb-6">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-emerald-950/40 border border-emerald-500/20 text-emerald-300/90"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Footer Metrics & Action Button */}
                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-emerald-500/10">
                    <div className="flex items-center gap-3 text-xs font-mono">
                      {project.metrics.map((m, mi) => (
                        <div key={mi} className="flex flex-col">
                          <span className="text-[10px] text-emerald-400/60 uppercase">{m.label}</span>
                          <span className="text-white font-medium">{m.value}</span>
                        </div>
                      ))}
                    </div>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-300 hover:text-white font-semibold transition group/btn"
                    >
                      <span>Repository</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
