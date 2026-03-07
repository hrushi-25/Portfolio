import Hero from "@/sections/Hero";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Contact from "@/sections/Contact";
import Experience from "@/sections/Experience";
import Certifications from "@/sections/Certifications";

export default function Home() {
  return (
    <div className="snap-y snap-mandatory">

      <div className="snap-start">
        <Hero />
      </div>

      <div className="snap-start">
        <Projects />
      </div>

      <div className="snap-start">
        <Skills />
      </div>

      <div className="snap-start">
        <Certifications />
      </div>

      <div className="snap-start">
        <Contact />
      </div>

    </div>
  );
}