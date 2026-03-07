"use client";
import { motion } from "framer-motion";
import { Github } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Salon Appointment Management System",
      description:
        "Full-stack booking and analytics dashboard application.",
      github: "https://github.com/hrushi-25/salon-appointment-management-",
    },
    {
      title: "Chat2Doc AI Assistant",
      description:
        "AI-powered document interaction using embeddings and vector search.",
      github: "https://github.com/hrushi-25/Chat2Doc",
    },
    {
      title: "Face Recognition Attendance System",
      description:
        "Real-time face detection and attendance automation system.",
      github: "https://github.com/hrushi-25/Face-emotion-recoginition-system",
    },
    {
      title: "Image Classification System",
      description:
        "CNN-based deep learning model for image category prediction.",
      github: "https://github.com/YOUR_GITHUB_LINK",
    },
  ];

  return (
    <section id="projects" className="relative py-28 px-8">
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
        >
          Featured{" "}
          <span className="bg-gradient-to-r from-[#3B82F6] to-[#A855F7] bg-clip-text text-transparent">
            Projects
          </span>
        </motion.h2>

        {/* Project Table */}
        <div className="bg-[#111827]/60 backdrop-blur-lg border border-[#1E293B] rounded-2xl overflow-hidden">

          {/* Header Row */}
          <div className="grid grid-cols-12 px-6 py-4 border-b border-[#1E293B] text-xs uppercase tracking-wider text-[#94A3B8]">
            <div className="col-span-4">Project</div>
            <div className="col-span-6">Description</div>
            <div className="col-span-2 text-right">Repo</div>
          </div>

          {/* Project Rows */}
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.12, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{
                y: -4,
                transition: { duration: 0.2 }
              }}
              className="grid grid-cols-12 px-6 py-6 border-b border-[#1E293B] items-center
                         hover:bg-[#0F172A] transition duration-300 group"
            >

              {/* Title */}
              <div className="col-span-4 font-semibold text-[#F8FAFC] group-hover:text-[#3B82F6] transition">
                {project.title}
              </div>

              {/* Description */}
              <div className="col-span-6 text-[#94A3B8] text-sm">
                {project.description}
              </div>

              {/* GitHub Button */}
              <div className="col-span-2 flex justify-end">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg border border-[#1E293B]
                             hover:border-[#3B82F6]
                             hover:bg-[#3B82F6]/10
                             transition duration-300
                             hover:scale-110"
                >
                  <Github size={18} />
                </a>
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}