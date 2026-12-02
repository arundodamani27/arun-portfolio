import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import EngineeringProof from "@/components/sections/EngineeringProof";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import { MotionProvider } from "@/components/ui/Section";

export default function Home() {
  return (
    <MotionProvider>
      <Navbar />
      <main className="min-h-screen bg-paper text-ink">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <EngineeringProof />
        <Education />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
