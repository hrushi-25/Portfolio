import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Contact from "@/sections/Contact";
import Experience from "@/sections/Experience";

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
        <Contact />
      </div>
    </div>
  );
}
