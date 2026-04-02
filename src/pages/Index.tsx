import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ResearchSection from "@/components/ResearchSection";
import FieldWorkSection from "@/components/FieldWorkSection";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import GalleryPreview from "@/components/GalleryPreview";
import BlogSection from "@/components/BlogSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Index() {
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
      <BlogSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
