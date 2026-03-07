"use client";

import { motion } from "framer-motion";

const skills = [
  {
    category: "Backend",
    items: [
      { name: "Python", level: 70 },
      { name: "Django", level: 50 },
      { name: "Flask", level: 65 },
      { name: "REST APIs", level: 65 },
      { name: "SQL", level: 75 },
      { name: "Database Design", level: 30 }
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "React", level: 55 },
      { name: "Next.js", level: 75 },
      { name: "Tailwind CSS", level: 60 }
    ],
  },
  {
    category: "AI / Machine Learning",
    items: [
      { name: "Machine Learning", level: 65 },
      { name: "Scikit-learn", level: 50 },
      { name: "Pandas", level: 75 },
      { name: "NumPy", level: 50 },
      { name: "Data Analysis", level: 60 },
      { name: "Model Evaluation", level: 75 }
    ],
  },
  {
    category: "Tools & Technologies",
    items: [
      { name: "Git & GitHub", level: 85 },
      { name: "VS Code", level: 90 },
      { name: "Docker (Basic)", level: 60 },
      { name: "Linux (Basic)", level: 65 },
      { name: "API Integration", level: 75 },
      { name: "Deployment (Vercel)", level: 80 }
    ],
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-8">
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
          Technical{" "}
          <span className="bg-gradient-to-r from-[#3B82F6] to-[#A855F7] bg-clip-text text-transparent">
          Expertise
          </span>
          </h2>
        </motion.div>

        {/* Skill Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {skills.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="backdrop-blur bg-[#111827]/60 backdrop-blur-lg border border-[#1E293B] border border-white/10 rounded-xl p-8 hover:bg-white/10 transition"
            >
              <h3 className="text-xl font-semibold mb-6 text-blue-400">
                {group.category}
              </h3>

              <div className="space-y-5">
                {group.items.map((skill) => (
                  <div key={skill.name}>
                    
                    {/* Skill Label */}
                    <div className="flex justify-between mb-2 text-sm">
                      <span>{skill.name}</span>
                      <span className="text-gray-400">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                      />
                    </div>

                  </div>
                ))}
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}