"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-8">

      {/* Background Glows */}
      <motion.div
        className="absolute top-[-200px] right-[-200px] w-[600px] h-[600px] bg-blue-500 rounded-full blur-[150px] opacity-40"
        animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute bottom-[-200px] left-[-200px] w-[600px] h-[600px] bg-purple-500 rounded-full blur-[150px] opacity-40"
        animate={{ x: [0, -40, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
      >

        {/* Left Content */}
        <div>
          <p className="text-blue-400 mb-4">Hi, I’m</p>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            HRISHIKESH <br /> RATHOD
          </h1>

          <p className="text-xl text-gray-300 mb-8 max-w-xl">
            I build modern web apps, AI projects, and scalable digital products
            with clean architecture and great user experience.
          </p>

          <div className="flex gap-4">
            <div className="flex gap-4">
  <button
    onClick={() =>
      document.getElementById("projects")?.scrollIntoView({
        behavior: "smooth",
      })
    }
    className="px-6 py-3 bg-gradient-to-r from-[#3B82F6] to-[#A855F7]
    hover:opacity-90 transition rounded-lg"
  >
    View Projects
  </button>

  <button
    onClick={() =>
      document.getElementById("contact")?.scrollIntoView({
        behavior: "smooth",
      })
    }
    className="px-6 py-3 bg-[#F97373] hover:bg-[#FB7185] transition rounded-lg"
  >
    Contact Me
  </button>
</div>


          </div>
        </div>

        {/* Right Visual Orb */}
<div className="flex items-center justify-center">
  <div className="relative w-80 h-80 md:w-96 md:h-96 flex items-center justify-center">

    {/* Rotating Ring */}
    <motion.div
      className="absolute w-full h-full rounded-full"
      style={{
        background:
          "conic-gradient(from 0deg, #3b82f6, #8b5cf6, #3b82f6)",
      }}
      animate={{ rotate: 360 }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear",
      }}
    />

    {/* Inner Black Circle */}
    <div className="relative w-[92%] h-[92%] rounded-full bg-black overflow-hidden z-10">

      <Image
        src="/hrishi.jpg"
        alt="Hrishikesh Rathod"
        width={500}
        height={200}
        className="w-full h-full object-cover"
        priority
      />

    </div>

  </div>
</div>


      </motion.div>
    </section>
  );
}
