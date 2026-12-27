import { Contact } from "@/components/home/Contact";
import { Experience } from "@/components/home/Experience";
import { Fintech } from "@/components/home/Fintech";
import { Hero } from "@/components/home/Hero";
import { Resume } from "@/components/home/Resume";
import { AllocationsScene, EngineeringScene, GigaBrainScene, ProjectsScene } from "@/components/home/Scenes";
import { SiteDock } from "@/components/home/SiteDock";
import { Stack } from "@/components/home/Stack";
import { Stats } from "@/components/home/Stats";
import { ScrollProgress } from "@/components/magicui/scroll-progress";

export default function Home() {
  return (
    <>
      <ScrollProgress className="h-[2px] from-accent via-accent to-accent" />
      {/* The pitch, then the work that backs it, then the full record. */}
      <main id="main" className="relative">
        <Hero />
        <AllocationsScene />
        <GigaBrainScene />
        <ProjectsScene />
        <EngineeringScene />
        <Fintech />
        <Experience />
        <Stack />
        <Stats />
        <Resume />
        <Contact />
      </main>
      <SiteDock />
    </>
  );
}
