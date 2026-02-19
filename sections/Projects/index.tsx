"use client";
import { motion } from "framer-motion";
import TiltCard from "@/components/ui/TiltCard";

export default function Projects() {
  const projects = [
    {
      title: "Salon Appointment Management System",
      description:
        "A full-stack web application to manage salon bookings, employees, and schedules.",
      tech: ["HTML", "CSS", "JavaScript", "LocalStorage"],
      github: "https://github.com/hrushi-25/salon-appointment-management-",
    },
    {
      title: "Chat2Doc",
      description:
        "Chat2Doc is an AI-powered document generation system designed to transform user instructions into clean, structured, and export-ready documents. Built using NLP and machine-learning techniques, Chat2Doc enables users to create reports, summaries, formatted explanations, and project documentation with minimal effort.",
      tech: ["Python", "Scikit-learn", "Pandas"],
      github: "https://github.com/hrushi-25/Chat2Doc",
    },
    {
      title: "Face Emotion Recoginition System",
      description:
        "An AI-powered image classification system with web interface.",
      tech: ["Python", "TensorFlow", "Streamlit", "OpenCv"],
      github: "https://github.com/hrushi-25/Face-emotion-recoginition-system",
    },
    {
      title: "Visitor Counter with Temperature Sensor",
      description:
        "IoT project to count visitors and display real-time temperature.",
      tech: ["Arduino", "Sensors", "Embedded C"],
      github: "https://github.com/yourusername/visitor-counter",
    },
  ];

  return (
    <section id="projects" className="relative min-h-screen py-32 px-8">
      <div className="max-w-6xl mx-auto">
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-12 text-center"
        >
          Projects
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <TiltCard key={index}>
              <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="relative group rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 blur-xl opacity-0 group-hover:opacity-100 transition" />

              <div className="relative flex flex-col h-full">
                <div>
                  <h3 className="text-2xl font-semibold mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-3 py-1 rounded-full bg-white/10 border border-white/10"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 transition text-sm"
                  >
                    View Code on GitHub →
                  </a>
                </div>
              </div>
            </motion.div>
            </TiltCard>
          ))}
        </div>

      </div>
    </section>
  );
}
