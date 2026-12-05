import { ArrowDownRight } from "lucide-react";
import { Reveal } from "@/components/sections/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Toolkit } from "./Toolkit";
import { VehicleScene } from "./VehicleScene";
import { Workflow } from "./Workflow";
import { AIVideos } from "./AIVideos";
import { domains, tools } from "./toolkit-data";
import "./ai-technology.css";

const trainingSkills = [
  "Video annotation", "Object tracking", "Prompt adherence", "Scene classification",
  "Temporal consistency", "Multimodal evaluation", "Data quality assurance", "Video captioning",
];

const libraryStats = [
  { value: tools.length, label: "Tools in library" },
  { value: String(Object.keys(domains).length).padStart(2, "0"), label: "Technology domains" },
  { value: "AI × Film", label: "Creative research focus" },
];

export function AITechnology() {
  return (
    <div className="ai-technology">
      <section
        data-scroll-section
        className="noise-overlay relative overflow-hidden border-b border-stroke"
        aria-labelledby="ai-technology-title"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_47%,rgba(255,184,0,.11),transparent_48%)]" aria-hidden="true" />
        <div className="site-container relative pb-9 pt-14 lg:pb-12 lg:pt-20">
          <div className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-12">
            <Reveal className="min-w-0 lg:col-span-7">
              <Badge tone="accent" dot>AI &amp; Technology</Badge>
              <div className="[container-type:inline-size]">
                <h1 id="ai-technology-title" className="display-title mt-6 text-[length:min(clamp(3rem,7.4vw,7.75rem),15cqi)] leading-[1.02] sm:mt-7">
                  Beyond<br />the <span className="text-accent">timeline.</span>
                </h1>
              </div>
              <p className="mt-5 max-w-[570px] text-base leading-8 text-secondary sm:mt-7 sm:text-lg">
                A creative technology library exploring generative media, intelligent post-production, and the future of multimedia AI.
              </p>
              <div className="mt-6 sm:mt-8">
                <Button href="#ai-toolkit">Explore the toolkit <ArrowDownRight size={16} aria-hidden="true" /></Button>
              </div>
            </Reveal>
            <Reveal className="min-w-0 lg:col-span-5" delay={.15}>
              <div className="machine mx-auto w-full max-w-[420px] lg:max-w-[520px]" aria-hidden="true">
                <div className="orbit" />
                <div className="orbit o2" />
                <div className="orbit o3" />
                <div className="chip"><strong>AI</strong><small>CREATIVE CORE</small></div>
                <div className="sat s1">GEN / VIDEO</div>
                <div className="sat s2">VISION / 01</div>
                <div className="sat s3">AUDIO / FX</div>
                <div className="sat s4">DATA / LAB</div>
              </div>
            </Reveal>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-stroke pt-5 sm:mt-10 sm:gap-6">
            {libraryStats.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-xs leading-5 text-secondary sm:text-sm">{label}</dt>
                <dd className="font-display text-xl font-semibold text-accent sm:text-3xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Toolkit />

      <section data-scroll-section id="ai-training" className="border-b border-stroke py-12 sm:py-16" aria-labelledby="ai-training-title">
        <div className="site-container grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <Reveal>
            <p className="eyebrow mb-5">Multimedia AI</p>
            <h2 id="ai-training-title" className="section-title">Train the eye.<br /><span className="text-accent">Evaluate the machine.</span></h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-secondary sm:text-base">
              Explore how professional editing knowledge translates into video annotation, model evaluation, temporal consistency and visual quality assessment.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {trainingSkills.map((skill) => <li key={skill} className="pill px-3 py-1.5">{skill}</li>)}
            </ul>
          </Reveal>
          <Reveal className="min-w-0" delay={.12}>
            <div className="demo car-demo rounded-card" role="img" aria-label="Animated vehicle annotation with a tracking box and confidence readout">
              <VehicleScene />
            </div>
          </Reveal>
        </div>
      </section>

      <Workflow />
      <AIVideos />
    </div>
  );
}
