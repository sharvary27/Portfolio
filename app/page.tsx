import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import Navbar from "@/ui/Navbar";

export default function Home() {
  return (
    <main>
      <Navbar/>
      <HeroSection />
      <AboutSection/>
      <ExperienceSection/>
      <ProjectsSection/>
      <ContactSection/>
    </main>
  );
}

