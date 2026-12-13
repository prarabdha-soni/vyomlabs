import { SHOW_TEAM } from "@/content";
import SiteShell from "@/components/SiteShell";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WhyItMatters from "@/components/WhyItMatters";
import Approach from "@/components/Approach";
import FocusAreas from "@/components/FocusAreas";
import Trust from "@/components/Trust";
import Team from "@/components/Team";
import Partner from "@/components/Partner";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <SiteShell home>
      <Hero />
      <About />
      <WhyItMatters />
      <Approach />
      <FocusAreas />
      <Trust />
      {SHOW_TEAM && <Team />}
      <Partner />
      <Contact />
    </SiteShell>
  );
}
