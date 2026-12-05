import { MotionRoot } from "@/components/motion/MotionRoot";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Stats } from "@/components/sections/Stats";
import { Segments } from "@/components/sections/Segments";
import { Commitments } from "@/components/sections/Commitments";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { motorTypes } from "@/lib/content";

export default function Home() {
  return (
    <MotionRoot>
      <Hero />
      <div className="border-y border-white/5 bg-ink-950 py-5">
        <Marquee
          items={motorTypes}
          label="Tipos de motor atendidos"
          itemClassName="font-mono text-xs uppercase tracking-[0.2em] text-steel-400"
          duration="40s"
        />
      </div>
      <Services />
      <Process />
      <Stats />
      <Segments />
      <Commitments />
      <Faq />
      <Contact />
    </MotionRoot>
  );
}
