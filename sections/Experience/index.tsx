"use client";

import React from "react";
import { motion } from "framer-motion";
import { GitBranch, Sparkles, Building2, Briefcase, GraduationCap, CheckCircle2 } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Founder & AI Solutions Engineer",
      company: "NeuraSpark Agency",
      location: "India",
      period: "May 2026 – Present",
      type: "Founding & Agency Leadership",
      highlights: [
        "Founded and developed an AI-focused digital solutions agency delivering AI assistants, automation systems, and full-stack web applications for businesses.",
        "Designed and developed scalable solutions using React.js, Python, Flask/FastAPI, REST APIs, SQL databases, and modern cloud platforms.",
        "Architected end-to-end client deliverables spanning intelligent conversational bots, workflow automations, and enterprise interfaces.",
      ],
      tech: ["Python", "React.js", "FastAPI", "Flask", "REST APIs", "SQL Databases", "Cloud Platforms"],
      badge: "FOUNDING ROLE",
    },
    {
      role: "Software Developer & AI Engineer Intern",
      company: "Pipetech AI Technologies",
      location: "Navi Mumbai, India",
      period: "June 2026 – July 2026",
      type: "AI & Software Engineering",
      highlights: [
        "Developing AI-powered applications, REST APIs, and automation solutions using Python and modern web technologies.",
        "Building scalable full-stack systems and collaborating on real-world software and machine learning projects.",
        "Contributing to production pipelines, data transformations, and model integration testing.",
      ],
      tech: ["Python", "REST APIs", "Automation", "Machine Learning", "Full-Stack Web"],
      badge: "AI INTERNSHIP",
    },
    {
      role: "Post Graduate Program Trainee",
      company: "Imarticus Learning",
      location: "Mumbai, India",
      period: "Mar 2026 – Apr 2026",
      type: "Intensive Data Analytics & BI Program",
      highlights: [
        "Completed intensive training in Data Analytics, Business Intelligence, SQL, Power BI, and AI applications.",
        "Gained hands-on experience with Python, Pandas, NumPy, Exploratory Data Analysis (EDA), and data visualization tools.",
        "Modeled complex datasets and constructed executive-ready analytical dashboards.",
      ],
      tech: ["Python", "Pandas", "NumPy", "SQL", "Power BI", "EDA", "Business Intelligence"],
      badge: "TRAINEE PROGRAM",
    },
  ];

  const education = {
    degree: "Bachelor of Engineering in Information Technology",
    institution: "University of Mumbai",
    period: "2022 – 2026",
    cgpa: "7.0 / 10",
    highlights: [
      "Core engineering focus on Data Structures & Algorithms, Database Management Systems (DBMS), Operating Systems, and Computer Networks.",
      "Comprehensive coursework in System Design, Object-Oriented Programming (OOP), and Software Engineering Life Cycle (SDLC).",
    ],
  };

  return (
    <section id="experience" className="relative py-28 px-4 md:px-8 max-w-6xl mx-auto">
      {/* Background Section Glow */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[180px] pointer-events-none -z-10" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-20"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/25 text-xs font-mono text-emerald-300 mb-4 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
          <GitBranch className="w-3.5 h-3.5 text-emerald-400" />
          <span>CHRONOLOGY // PROFESSIONAL ROOTS & EDUCATION</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6">
          Experience, Agency & <br />
          <span className="font-normal bg-gradient-to-r from-emerald-300 via-teal-200 to-white bg-clip-text text-transparent">
            Academic Foundations
          </span>
        </h2>
        <p className="text-gray-300/80 font-light text-base md:text-lg leading-relaxed">
          From founding an AI-focused digital solutions agency and engineering production AI systems to university information technology foundations.
        </p>
      </motion.div>

      {/* Experience Timeline */}
      <div className="relative pl-6 md:pl-10 border-l-2 border-emerald-500/25 space-y-12 ml-4 md:ml-12 mb-16">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.role}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12, duration: 0.6 }}
            className="relative group"
          >
            {/* Timeline Node Ring */}
            <div className="absolute -left-[35px] md:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-[#030d07] border-2 border-emerald-400 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.8)] group-hover:scale-125 transition-transform duration-300">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping opacity-75" />
            </div>

            {/* Content Card */}
            <div className="rounded-3xl bg-[#04140b]/80 border border-emerald-500/25 p-7 md:p-8 hover:border-emerald-400/50 hover:bg-[#062013] transition-all duration-300 hover:shadow-[0_0_35px_rgba(16,185,129,0.15)] backdrop-blur-xl">
              {/* Top Row: Period & Badge */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-xl bg-emerald-500 text-black font-mono font-bold text-xs shadow-[0_0_15px_rgba(16,185,129,0.4)]">
                    {exp.badge}
                  </span>
                  <span className="text-xs font-mono text-emerald-400/90 font-medium">
                    {exp.period}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
                  <Building2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{exp.company} &bull; {exp.location}</span>
                </div>
              </div>

              {/* Role Title */}
              <h3 className="text-2xl font-medium text-white mb-1 tracking-tight group-hover:text-emerald-200 transition-colors">
                {exp.role}
              </h3>
              <p className="text-xs font-mono text-emerald-400/70 mb-5">
                // {exp.type}
              </p>

              {/* Highlights */}
              <div className="space-y-2.5 mb-6">
                {exp.highlights.map((point, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-gray-300/90 font-light leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-1 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-emerald-500/15">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-emerald-950/50 border border-emerald-500/20 text-emerald-300/85"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* EDUCATION BLOCK */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl bg-gradient-to-r from-emerald-950/60 via-[#041a0f]/80 to-emerald-950/60 border border-emerald-500/30 p-8 md:p-10 backdrop-blur-xl relative overflow-hidden"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-emerald-500/20 mb-6">
          <div className="flex items-start gap-4">
            <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                  EDUCATION // UNIVERSITY
                </span>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold">
                  CGPA: {education.cgpa}
                </span>
              </div>
              <h3 className="text-2xl font-medium text-white tracking-tight">
                {education.degree}
              </h3>
              <p className="text-sm font-mono text-emerald-300/80 mt-1">
                {education.institution} &bull; {education.period}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300/90 font-light">
          {education.highlights.map((h, i) => (
            <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-black/30 border border-emerald-500/15">
              <Sparkles className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span>{h}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
