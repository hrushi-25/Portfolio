"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Leaf, ShieldCheck, Zap, GitBranch, RefreshCw, Terminal } from "lucide-react";

export default function Ethos() {
  const pillars = [
    {
      icon: Leaf,
      title: "Symbiotic Systems Design",
      subtitle: "Deterministic Foundations",
      description:
        "Software conceived not as static code, but as an evolving ecosystem. Clean modular separation, zero redundant compute, and predictable state transitions.",
      metrics: "0% Bloat • Tree-Shaken",
    },
    {
      icon: Cpu,
      title: "Neural & Vector Grounding",
      subtitle: "Context-Aware Intelligence",
      description:
        "Embedding machine learning models, vector similarity search, and cognitive pipelines seamlessly into production web applications without latency penalties.",
      metrics: "Sub-20ms Vector Retrieval",
    },
    {
      icon: Zap,
      title: "Zero-Latency UI Engineering",
      subtitle: "Tactile Digital Physics",
      description:
        "Pairing GPU-accelerated WebGL shaders and Three.js visual computing with smooth 60fps micro-interactions, editorial typography, and high accessibility.",
      metrics: "60 FPS • Edge Optimized",
    },
    {
      icon: ShieldCheck,
      title: "Production Resilience",
      subtitle: "Fault-Tolerant Architectures",
      description:
        "Type-safe contracts, hardened API endpoints, disciplined data modeling in SQL, and automated deployment pipelines ensuring 99.9% uptime.",
      metrics: "End-to-End Type Safety",
    },
  ];

  return (
    <section id="ethos" className="relative py-28 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-20"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/25 text-xs font-mono text-emerald-400 mb-4">
          <Leaf className="w-3.5 h-3.5" />
          <span>SYLVA PHILOSOPHY // SYSTEM FOUNDATIONS</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6">
          The Living Systems <br />
          <span className="font-normal bg-gradient-to-r from-emerald-300 via-teal-200 to-white bg-clip-text text-transparent">
            Architectural Ethos
          </span>
        </h2>
        <p className="text-gray-300/80 font-light text-base md:text-lg leading-relaxed">
          Inspired by natural organisms that survive and thrive through harmony, efficiency, and continuous adaptation. How I construct software at scale.
        </p>
      </motion.div>

      {/* Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {pillars.map((pillar, idx) => {
          const Icon = pillar.icon;
          return (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12, duration: 0.5 }}
              className="group relative rounded-2xl bg-[#04140b]/80 border border-emerald-500/20 p-6 flex flex-col justify-between hover:border-emerald-400/50 hover:bg-[#072414] transition-all duration-300 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] hover:-translate-y-1 backdrop-blur-md"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center mb-5 text-emerald-400 group-hover:scale-110 group-hover:text-emerald-300 group-hover:border-emerald-400 transition-all duration-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono text-emerald-400/70 uppercase tracking-wider block mb-1">
                  {pillar.subtitle}
                </span>
                <h3 className="text-xl font-medium text-white mb-3 tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-sm text-gray-300/80 leading-relaxed font-light mb-6">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-4 border-t border-emerald-500/15 flex items-center justify-between text-xs font-mono text-emerald-300/80">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {pillar.metrics}
                </span>
                <span className="text-emerald-500/50">0{idx + 1}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* System Telemetry Banner */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-12 rounded-2xl bg-gradient-to-r from-emerald-950/70 via-[#041e12]/80 to-emerald-950/70 border border-emerald-500/25 p-6 md:p-8 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <Terminal className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-white font-medium text-lg">Active System Specifications</h4>
            <p className="text-xs font-mono text-emerald-400/80 mt-0.5">
              TARGET: PRODUCTION • RUNTIME: NEXT.js 16 + TURBOPACK • SHADER: WEBGL THREE.JS
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="px-4 py-2 rounded-xl bg-black/40 border border-emerald-500/20 text-emerald-300">
            SYSTEM LOAD: <span className="text-white font-bold">12%</span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-black/40 border border-emerald-500/20 text-emerald-300">
            HEALTH: <span className="text-emerald-400 font-bold">100% NOMINAL</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
