import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { SkillsTools } from "@/components/sections/skills-tools";
import { SelectedWork } from "@/components/sections/selected-work";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <SkillsTools />
      <Experience />
      <SelectedWork />
      <Contact />
    </>
  );
}
