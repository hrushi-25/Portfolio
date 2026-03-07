"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export default function CertificationsSection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const certifications = [
    {
      title: "Kaggle Python Course",
      issuer: "Kaggle",
      date: "2026",
      image: "/certificates/kaggle.jpeg",
    },
    
    {
      title: "Wells Fargo Software Engineering Internship",
      issuer: "Forage",
      date: "2024",
      image: "/certificates/well forgo.jpeg",
    },
  ];

  return (
    <section className="relative py-28 px-8">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
          Professional{" "}
          <span className="bg-gradient-to-r from-[#3B82F6] to-[#A855F7] bg-clip-text text-transparent">
          Certifications
          </span>
          </h2>
          <p className="text-gray-400 max-w-2xl">
            Verified learning and technical validation.
          </p>
        </motion.div>

        <div className="border border-white/10 rounded-2xl overflow-hidden">

          <div className="grid grid-cols-12 px-6 py-4 border-b border-white/10 text-sm uppercase text-gray-400">
            <div className="col-span-6">Certification</div>
            <div className="col-span-4">Issuer</div>
            <div className="col-span-2 text-right">Year</div>
          </div>

          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedImage(cert.image)}
              className="grid grid-cols-12 px-6 py-6 border-b border-white/10 items-center hover:bg-white/5 transition cursor-pointer"
            >
              <div className="col-span-6 font-semibold">
                {cert.title}
              </div>

              <div className="col-span-4 text-gray-400 text-sm">
                {cert.issuer}
              </div>

              <div className="col-span-2 text-right text-blue-400 text-sm">
                {cert.date}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-lg flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full px-4">
            <Image
              src={selectedImage}
              alt="Certificate"
              width={1200}
              height={800}
              className="rounded-lg"
            />
          </div>
        </div>
      )}
    </section>
  );
}