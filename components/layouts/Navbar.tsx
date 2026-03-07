"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Linkedin, FileText } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [active, setActive] = useState("projects");

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      const sections = ["projects", "skills", "certifications", "contact"];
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
  }, [isHome]);

  const linkClass = (id: string) =>
    active === id && isHome
      ? "text-white"
      : "text-gray-400 hover:text-white transition";

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="pointer-events-auto backdrop-blur bg-[#020617]/70 backdrop-blur-lg border border-[#1E293B] border border-white/10 rounded-2xl px-6 py-3 shadow-lg"
      >
        <div className="flex items-center gap-6 text-sm">

          <Link
            href="/"
            className="font-semibold text-white mr-2 hover:text-blue-400 transition"
          >
            Hrishikesh
          </Link>

          <Link href="/#projects" className={linkClass("projects")}>
            Projects
          </Link>

          <Link href="/#skills" className={linkClass("skills")}>
            Skills
          </Link>

          <Link
          href="/certifications"
          className="text-gray-400 hover:text-white transition"
          >
          Certifications
          </Link>

          <Link href="/#contact" className={linkClass("contact")}>
            Contact
          </Link>

          <div className="w-px h-4 bg-white/20 mx-1" />

          <a
            href="https://github.com/hrushi-25"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <Github size={18} />
          </a>

          <a
            href="https://www.linkedin.com/in/hrishikesh-rathod-060328320?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <Linkedin size={18} />
          </a>

          <div className="w-px h-4 bg-white/20 mx-1" />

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