import { HeroSection } from "@/src/components/hero/HeroSection";
import { AboutSection } from "@/src/components/about/AboutSection";
import { ExperienceSection } from "@/src/components/experience/ExperienceSection";
import { ProjectsSection } from "@/src/components/projects/ProjectsSection";
import { SkillsSection } from "@/src/components/skills/SkillsSection";
import { EducationSection } from "@/src/components/education/EducationSection";
import { ContactCTA } from "@/src/components/ContactCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <EducationSection />
      <ContactCTA />
    </>
  );
}
