import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutTearSection from "@/components/AboutTearSection";
import SelectedProjectsSection from "@/components/SelectedProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative w-full">
      <Navbar />
      <HeroSection />
      <AboutTearSection />
      <SelectedProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
