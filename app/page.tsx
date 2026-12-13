import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutTearSection from "@/components/AboutTearSection";
import SelectedProjectsSection from "@/components/SelectedProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.siddhant-shrestha.com.np/#website",
      url: "https://www.siddhant-shrestha.com.np",
      name: "Siddhant Shrestha — Portfolio",
      description:
        "Portfolio of Siddhant Shrestha, Full-Stack Developer based in Kathmandu, Nepal.",
      inLanguage: "en-US",
    },
    {
      "@type": "Person",
      "@id": "https://www.siddhant-shrestha.com.np/#person",
      name: "Siddhant Shrestha",
      url: "https://www.siddhant-shrestha.com.np",
      image: "https://www.siddhant-shrestha.com.np/Images/og-image.png",
      jobTitle: "Full-Stack Developer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressCountry: "NP",
      },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Nepal College of Information Technology (NCIT)",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "Herald College Kathmandu (University of Wolverhampton)",
        },
      ],
      sameAs: [
        "https://github.com/Siddh07",
        "https://www.linkedin.com/in/siddhant-shrestha-341853198/",
        "https://www.instagram.com/siddhant_shrestha_07/",
      ],
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "Tailwind CSS",
        "REST APIs",
        "SQL",
      ],
    },
  ],
};

export default function Home() {
  return (
    <main className="relative w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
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
