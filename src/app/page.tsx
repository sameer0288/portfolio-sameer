import { Hero } from "@/components/Hero";
import { RecordStrip } from "@/components/RecordStrip";
import { StackSection } from "@/components/StackSection";
import { FreelanceBand } from "@/components/FreelanceBand";
import { WorkSection } from "@/components/WorkSection";
import { Chapters } from "@/components/Chapters";
import { SkillsSection } from "@/components/SkillsSection";
import { AboutSection } from "@/components/AboutSection";
import { ResumeSection } from "@/components/ResumeSection";
import { ContactSection } from "@/components/ContactSection";
import { ConnectCard } from "@/components/ConnectCard";

export default function HomePage() {
  return (
    <>
      <Hero />
      <RecordStrip />
      <StackSection />
      <FreelanceBand />
      <WorkSection />
      <Chapters />
      <SkillsSection />
      <AboutSection />
      <ResumeSection />
      <ConnectCard />
      <ContactSection />
    </>
  );
}
