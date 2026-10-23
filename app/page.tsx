import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { GamingCon } from "@/components/sections/gamingcon";
import { Hero } from "@/components/sections/hero";
import { InfluencerMarketing } from "@/components/sections/influencer-marketing";
import { MetaAds } from "@/components/sections/meta-ads";
import { Results } from "@/components/sections/results";
import { SkillsTools } from "@/components/sections/skills-tools";
import { SocialCase } from "@/components/sections/social-case";
import { Ticker } from "@/components/sections/ticker";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <About />
      <InfluencerMarketing />
      <MetaAds />
      <SocialCase />
      <GamingCon />
      <Results />
      <SkillsTools />
      <Experience />
      <Contact />
    </>
  );
}
