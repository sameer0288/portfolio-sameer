import { Hero } from "@/components/Hero";
import { RecordStrip } from "@/components/RecordStrip";
import { WorkSection } from "@/components/WorkSection";
import { Chapters } from "@/components/Chapters";
import { SkillsSection } from "@/components/SkillsSection";
import { AboutSection } from "@/components/AboutSection";
import { ResumeSection } from "@/components/ResumeSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <RecordStrip />
      <WorkSection />
      <Chapters />
      <SkillsSection />
      <AboutSection />
      <ResumeSection />
      <ContactSection />
    </>
  );
}
