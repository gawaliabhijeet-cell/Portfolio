import { useRef } from "react";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import LogosBand from "./components/LogosBand";
import MarqueeBand from "./components/MarqueeBand";
import Navbar from "./components/Navbar";
import ProjectsSection from "./components/ProjectsSection";
import ScrollBackground from "./components/ScrollBackground";
import ServicesSection from "./components/ServicesSection";
import TestimonialsSection from "./components/TestimonialsSection";

export default function App() {
  const heroRef = useRef(null);

  return (
    <>
      <ScrollBackground heroRef={heroRef} />
      <Navbar />

      <main className="relative z-10">
        <HeroSection ref={heroRef} />
        <MarqueeBand />
        <AboutSection />
        <LogosBand />
        <ProjectsSection />
        <ServicesSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
