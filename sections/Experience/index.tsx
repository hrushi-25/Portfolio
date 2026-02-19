"use client";
import { motion } from "framer-motion";

export default function Experience() {
  const timeline = [
    {
      year: "2026",
      role: "AI & Product Development",
      description:
        "Building AI-powered web applications, interactive portfolio systems, and scalable product architectures.",
      tech: ["Next.js", "React", "AI", "UI Engineering"],
    },
    {
      year: "2025",
      role: "Machine Learning Prediction System",
      description:
        "Developed ML pipelines for enterprise forecasting using Python, Pandas, and Scikit-learn.",
      tech: ["Python", "ML", "Data Analysis"],
    },
    {
      year: "2024",
      role: "Salon Management System",
      description:
        "Built a full-stack booking and employee management system with analytics dashboards.",
      tech: ["JavaScript", "LocalStorage", "Dashboard"],
    },
    {
      year: "2023",
      role: "Started IT Engineering",
      description:
        "Began focusing on web development, AI systems, and scalable digital products.",
      tech: ["Programming", "Web Dev"],
    },
  ];

  return (
    <section
      id="experience"
      className="relative min-h-screen py-32 px-8 bg-white dark:bg-black transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
        >
          Experience & Journey
        </motion.h2>

        <div className="space-y-10">
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6"
            >
              {/* Year */}
              <span className="text-blue-400 text-sm font-semibold">
                {item.year}
              </span>

              {/* Role */}
              <h3 className="text-xl font-semibold mt-1">
                {item.role}
              </h3>

              {/* Description */}
              <p className="text-gray-400 mt-2">
                {item.description}
              </p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {item.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 rounded-full border border-white/10 bg-white/5"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Gradient Accent */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/0 to-purple-500/0 hover:from-blue-500/10 hover:to-purple-500/10 transition pointer-events-none" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
