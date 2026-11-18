"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Layout,
  Database,
  Cloud,
  Terminal,
  Cpu,
  Layers,
  Sparkles,
  BookOpen,
} from "lucide-react";

interface SkillItem {
  name: string;
  level: number;
  highlight?: boolean;
}

interface SkillGroup {
  id: string;
  category: string;
  icon: React.ElementType;
  tagline: string;
  items: SkillItem[];
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const skillGroups: SkillGroup[] = [
    {
      id: "ai-ml",
      category: "AI, Machine Learning & Data",
      icon: Brain,
      tagline: "Neural networks, NLP, machine learning pipelines & data processing",
      items: [
        { name: "Python", level: 95, highlight: true },
        { name: "TensorFlow & Keras", level: 80 },
        { name: "Scikit-learn", level: 85 },
        { name: "Natural Language Processing (NLP)", level: 85, highlight: true },
        { name: "OpenCV & Computer Vision", level: 80 },
        { name: "Pandas & NumPy", level: 90 },
        { name: "PySpark & Big Data", level: 75 },
        { name: "CNN Architectures (Basic)", level: 75 },
        { name: "Model Deployment", level: 80, highlight: true },
      ],
    },
    {
      id: "backend-db",
      category: "Backend & Databases",
      icon: Database,
      tagline: "High-performance microservices, REST APIs & relational/NoSQL schemas",
      items: [
        { name: "FastAPI", level: 90, highlight: true },
        { name: "Flask", level: 90, highlight: true },
        { name: "Django", level: 80 },
        { name: "REST API Development", level: 95, highlight: true },
        { name: "Node.js (Basics)", level: 70 },
        { name: "PostgreSQL & MySQL", level: 85 },
        { name: "SQLite", level: 90 },
        { name: "Firebase Firestore", level: 80 },
      ],
    },
    {
      id: "frontend",
      category: "Frontend & Languages",
      icon: Layout,
      tagline: "Interactive client applications, responsive styling & component architecture",
      items: [
        { name: "React.js", level: 90, highlight: true },
        { name: "JavaScript (ES6+)", level: 90, highlight: true },
        { name: "Tailwind CSS", level: 95, highlight: true },
        { name: "HTML5 & CSS3", level: 95 },
        { name: "Bootstrap", level: 85 },
      ],
    },
    {
      id: "devops-tools",
      category: "DevOps, Cloud & Developer Tools",
      icon: Cloud,
      tagline: "Containers, automated pipelines, cloud hosts & interactive tooling",
      items: [
        { name: "Docker", level: 80, highlight: true },
        { name: "Kubernetes", level: 70 },
        { name: "CI/CD Pipelines & GitHub Actions", level: 85, highlight: true },
        { name: "Vercel & Render Deployment", level: 90 },
        { name: "Git & GitHub", level: 95, highlight: true },
        { name: "Postman API Testing", level: 90 },
        { name: "VS Code Tooling", level: 95 },
        { name: "Streamlit Prototyping", level: 85 },
        { name: "Power BI & Analytics", level: 80 },
      ],
    },
  ];

  const coreConcepts = [
    "Data Structures & Algorithms",
    "Object-Oriented Programming (OOP)",
    "Database Management Systems (DBMS)",
    "Operating Systems",
    "Computer Networks",
    "System Design (Basics)",
    "Software Development Life Cycle (SDLC)",
  ];

  const filteredGroups =
    activeTab === "all"
      ? skillGroups
      : skillGroups.filter((g) => g.id === activeTab);

  return (
    <section id="skills" className="relative py-28 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Background Section Glow */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[500px] bg-emerald-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/25 text-xs font-mono text-emerald-300 mb-4 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
          <Cpu className="w-3.5 h-3.5 text-emerald-400" />
          <span>TECHNICAL MATRIX // COMPETENCIES & TOOLKIT</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6">
          Technical Skills & <br />
          <span className="font-normal bg-gradient-to-r from-emerald-300 via-teal-200 to-white bg-clip-text text-transparent">
            Engineering Capabilities
          </span>
        </h2>
        <p className="text-gray-300/80 font-light text-base md:text-lg leading-relaxed">
          Comprehensive proficiencies across AI & ML pipelines, backend systems, database engineering, modern frontend interfaces, and cloud DevOps toolchains.
        </p>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all duration-300 ${
              activeTab === "all"
                ? "bg-emerald-500 text-black font-semibold shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                : "bg-[#04160d]/80 text-emerald-300/70 border border-emerald-500/20 hover:text-white"
            }`}
          >
            All Disciplines
          </button>
          {skillGroups.map((group) => (
            <button
              key={group.id}
              onClick={() => setActiveTab(group.id)}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all duration-300 ${
                activeTab === group.id
                  ? "bg-emerald-500 text-black font-semibold shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                : "bg-[#04160d]/80 text-emerald-300/70 border border-emerald-500/20 hover:text-white"
              }`}
            >
              {group.category}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Skills Groups Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {filteredGroups.map((group, gIdx) => {
          const Icon = group.icon;
          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gIdx * 0.1, duration: 0.5 }}
              className="rounded-3xl bg-[#04140b]/80 border border-emerald-500/25 p-7 md:p-8 hover:border-emerald-400/50 hover:bg-[#062013] transition-all duration-300 hover:shadow-[0_0_40px_rgba(16,185,129,0.15)] backdrop-blur-xl"
            >
              {/* Group Header */}
              <div className="flex items-center gap-3.5 mb-2 pb-4 border-b border-emerald-500/15">
                <div className="w-11 h-11 rounded-xl bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-medium text-white tracking-tight">
                    {group.category}
                  </h3>
                  <p className="text-xs font-mono text-emerald-400/75">
                    {group.tagline}
                  </p>
                </div>
              </div>

              {/* Skill Items */}
              <div className="space-y-4 mt-6">
                {group.items.map((skill, sIdx) => (
                  <div key={skill.name} className="group/item">
                    <div className="flex justify-between items-baseline mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-medium ${
                          skill.highlight ? "text-emerald-300 font-semibold" : "text-gray-200"
                        } group-hover/item:text-white transition-colors`}>
                          {skill.name}
                        </span>
                        {skill.highlight && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            CORE
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-mono text-emerald-400/90 font-medium">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Bioluminescent Progress Track */}
                    <div className="w-full h-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/20 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: sIdx * 0.04, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-teal-300 shadow-[0_0_8px_rgba(52,211,153,0.7)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* CORE COMPUTER SCIENCE CONCEPTS BANNER */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl bg-gradient-to-r from-emerald-950/60 via-[#041a0f]/80 to-emerald-950/60 border border-emerald-500/25 p-7 md:p-9 backdrop-blur-xl"
      >
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-emerald-500/20">
          <BookOpen className="w-5 h-5 text-emerald-400" />
          <div>
            <h3 className="text-lg font-medium text-white tracking-tight">Core Computer Science & Systems Engineering</h3>
            <p className="text-xs font-mono text-emerald-400/80">Foundational principles powering scalable software development</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {coreConcepts.map((concept) => (
            <div
              key={concept}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-black/40 border border-emerald-500/25 text-xs font-mono text-emerald-200 hover:border-emerald-400 hover:text-white transition shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>{concept}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
