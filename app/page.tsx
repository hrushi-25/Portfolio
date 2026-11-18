import Hero from "@/sections/Hero";
import Ethos from "@/sections/Ethos";
import Projects from "@/sections/Projects";
import Skills from "@/sections/Skills";
import Experience from "@/sections/Experience";
import Certifications from "@/sections/Certifications";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <div className="relative w-full flex flex-col bg-[#030906] overflow-x-hidden">
      {/* 1. Sylva — Living Green Hero Section */}
      <Hero />

      {/* 2. Living Systems Architecture & Ethos */}
      <Ethos />

      {/* 3. Featured Ecosystem Deployments (Projects) */}
      <Projects />

      {/* 4. Living Technical Ecosystem & Matrix (Skills) */}
      <Skills />

      {/* 5. Evolutionary Journey & Growth Rings (Experience) */}
      <Experience />

      {/* 6. Accredited Credentials & Validations (Certifications) */}
      <Certifications />

      {/* 7. Communications Terminal (Contact) */}
      <Contact />
    </div>
  );
}
