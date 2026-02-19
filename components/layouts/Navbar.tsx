"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Github, Linkedin, FileText, Sun, Moon } from "lucide-react";
import { useTheme } from "@/lib/useTheme";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [active, setActive] = useState("projects");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["projects", "skills", "contact"];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const id of sections) {
        const section = document.getElementById(id);
        if (!section) continue;

        const top = section.offsetTop;
        const height = section.offsetHeight;

        if (scrollPosition >= top && scrollPosition < top + height) {
          setActive(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass = (id: string) =>
    active === id
      ? "text-white"
      : "text-gray-400 hover:text-white transition";

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="pointer-events-auto backdrop-blur bg-white/40 dark:bg-black/40 border border-white/10 rounded-2xl px-6 py-3 shadow-lg"
      >
        <div className="flex items-center gap-6 text-sm">

          {/* Logo */}
          <span className="font-semibold text-white mr-2">
            Hrishikesh
          </span>

          {/* Nav links */}
          <a href="#projects" className={linkClass("projects")}>
            Projects
          </a>
          <a href="#skills" className={linkClass("skills")}>
            Skills
          </a>
          <a href="#contact" className={linkClass("contact")}>
            Contact
          </a>

          <div className="w-px h-4 bg-white/20 mx-1" />

          {/* Social */}
          <a
            href="https://github.com/YOUR_GITHUB_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <Github size={18} />
          </a>

          <a
            href="https://linkedin.com/in/YOUR_LINKEDIN_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <Linkedin size={18} />
          </a>

          <div className="w-px h-4 bg-white/20 mx-1" />

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-md hover:bg-white/10 transition"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Resume */}
          <a
            href="/resume"
            target="_blank"
            className="flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-600/80 hover:bg-blue-500 transition text-white text-xs"
          >
            <FileText size={14} />
            Resume
          </a>

        </div>
      </motion.div>
    </nav>
  );
}
