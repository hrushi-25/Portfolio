"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Award, ShieldCheck, X, FileCheck, CheckCircle2 } from "lucide-react";

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  location?: string;
  date: string;
  credentialId: string;
  image?: string;
  summary: string;
  skills: string[];
}

export default function CertificationsSection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const certifications: Certificate[] = [
    {
      id: "python-datascience-nettech",
      title: "Python for Data Science",
      issuer: "Net-tech India",
      location: "Thane",
      date: "2026",
      credentialId: "NTI-PY-DS-2026",
      summary:
        "Comprehensive certification in Python for data science, covering data manipulation, scientific computing, NumPy, Pandas, exploratory data analysis, and predictive modeling.",
      skills: ["Python", "Data Science", "Pandas", "NumPy", "EDA", "Statistical Analysis"],
    },
    {
      id: "sql-datascience-nettech",
      title: "SQL for Data Science",
      issuer: "Net-tech India",
      location: "Thane",
      date: "2026",
      credentialId: "NTI-SQL-DS-2026",
      summary:
        "Specialized certification in relational database querying, multi-table joins, subqueries, aggregation functions, indexing, and data preparation for analytical pipelines.",
      skills: ["SQL", "Relational Databases", "Data Querying", "Aggregation", "Database Design"],
    },
    {
      id: "python101-ibm",
      title: "Python 101 for Data Science",
      issuer: "IBM Cognitive Class",
      location: "IBM Cloud",
      date: "2026",
      credentialId: "IBM-CC-PY101-DS",
      summary:
        "Foundational accreditation by IBM covering Python syntax, data structures, conditional execution, loops, function definitions, and introductory scientific packages.",
      skills: ["Python Fundamentals", "IBM Cloud", "Data Structures", "Scientific Python"],
    },
    {
      id: "python-kaggle",
      title: "Python Course Certification",
      issuer: "Kaggle",
      location: "Online",
      date: "2026",
      credentialId: "KAG-PY-CERT-2026",
      image: "/certificates/kaggle.jpeg",
      summary:
        "Hands-on programming validation from Kaggle focusing on idiomatic Python, algorithmic problem solving, list comprehensions, and data analytics workflows.",
      skills: ["Python", "Algorithms", "List Comprehensions", "Analytics Workflows"],
    },
    {
      id: "ml-nettech",
      title: "Machine Learning Certification",
      issuer: "Net-tech India",
      location: "Thane",
      date: "2026",
      credentialId: "NTI-ML-CERT-2026",
      summary:
        "End-to-end machine learning certification covering supervised and unsupervised algorithms, regression, classification, clustering, model evaluation, and hyperparameter tuning.",
      skills: ["Machine Learning", "Scikit-learn", "Classification", "Regression", "Model Evaluation"],
    },
  ];

  return (
    <section id="certifications" className="relative py-28 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Background Section Glow */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[170px] pointer-events-none -z-10" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/25 text-xs font-mono text-emerald-300 mb-4 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
          <Award className="w-3.5 h-3.5 text-emerald-400" />
          <span>CREDENTIALS // ACCREDITED EXPERTISE</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6">
          Verified Certifications & <br />
          <span className="font-normal bg-gradient-to-r from-emerald-300 via-teal-200 to-white bg-clip-text text-transparent">
            Technical Accreditations
          </span>
        </h2>
        <p className="text-gray-300/80 font-light text-base md:text-lg leading-relaxed">
          Accredited credentials across Python, Machine Learning, SQL, and Data Science from Net-tech India, IBM Cognitive Class, and Kaggle.
        </p>
      </motion.div>

      {/* Certifications Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="group rounded-3xl bg-[#04140b]/80 border border-emerald-500/25 p-7 hover:border-emerald-400/50 hover:bg-[#062013] transition-all duration-300 hover:shadow-[0_0_35px_rgba(16,185,129,0.18)] backdrop-blur-xl flex flex-col justify-between"
          >
            <div>
              {/* Top Row: Issuer & Date */}
              <div className="flex items-center justify-between pb-4 border-b border-emerald-500/15 mb-5">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono text-emerald-300 uppercase tracking-wider font-semibold">
                    {cert.issuer} {cert.location ? `· ${cert.location}` : ""}
                  </span>
                </div>
                <span className="text-xs font-mono px-2 py-0.5 rounded-lg bg-emerald-950/60 border border-emerald-500/20 text-emerald-400">
                  {cert.date}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-medium text-white mb-3 tracking-tight group-hover:text-emerald-200 transition-colors">
                {cert.title}
              </h3>

              {/* Summary */}
              <p className="text-xs text-gray-300/85 leading-relaxed font-light mb-6">
                {cert.summary}
              </p>

              {/* Skills Validated */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {cert.skills.map((s) => (
                  <span
                    key={s}
                    className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-emerald-950/40 border border-emerald-500/20 text-emerald-300/85"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Row */}
            <div className="pt-4 border-t border-emerald-500/15 flex items-center justify-between text-xs font-mono">
              <span className="text-[10px] text-emerald-400/70">
                {cert.credentialId}
              </span>

              {cert.image ? (
                <button
                  onClick={() => setSelectedImage(cert.image!)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 hover:text-black border border-emerald-500/30 text-emerald-300 text-xs font-mono font-medium transition shadow-sm"
                >
                  <FileCheck className="w-3.5 h-3.5" />
                  <span>View</span>
                </button>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified</span>
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Image Modal Popup */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden border border-emerald-500/40 bg-[#04140b] shadow-[0_0_60px_rgba(16,185,129,0.3)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-emerald-500/20 bg-emerald-950/40">
                <span className="text-xs font-mono text-emerald-300 uppercase tracking-wider">
                  VERIFIED CREDENTIAL ARCHIVE
                </span>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="p-1.5 rounded-lg bg-emerald-900/40 text-emerald-300 hover:text-white hover:bg-emerald-700/50 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Certificate Image */}
              <div className="relative w-full aspect-[4/3] bg-black">
                <Image
                  src={selectedImage}
                  alt="Verified Certificate"
                  fill
                  className="object-contain p-2"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
