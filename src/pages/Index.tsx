import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ResearchSection from "@/components/ResearchSection";
import FieldWorkSection from "@/components/FieldWorkSection";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import GalleryPreview from "@/components/GalleryPreview";

import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Index() {
  useEffect(() => {
    document.title = "Syed Inzimam Ali Shah | Wildlife Conservation Biologist, Chitral Pakistan";
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", "https://syedinzimam.com/");
  }, []);

  return (
    <div className="min-h-screen bg-cream">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ResearchSection />
      <FieldWorkSection />
      <SkillsSection />
      <EducationSection />
      <GalleryPreview />
      
      <ContactSection />
      <Footer />
    </div>
  );
}
