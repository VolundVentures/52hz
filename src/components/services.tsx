"use client";

import { motion } from "framer-motion";
import Reveal, { RevealText } from "./reveal";
import {
  Sparkles,
  Film,
  Palette,
  Layers,
  Cpu,
  Volume2,
} from "lucide-react";
import type { ReactNode } from "react";

type Service = {
  n: string;
  title: string;
  blurb: string;
  icon: ReactNode;
  tall?: boolean;
  wide?: boolean;
  accent?: boolean;
};

const services: Service[] = [
  {
    n: "01",
    title: "Brand Identity",
    blurb:
      "Strategic systems, naming, visual language and guidelines engineered for scale across AI-native touchpoints.",
    icon: <Palette strokeWidth={1.2} size={36} />,
    tall: true,
  },
  {
    n: "02",
    title: "Generative Campaigns",
    blurb:
      "Concept-to-launch campaigns where generative pipelines are part of the creative — not a gimmick on top of it.",
    icon: <Sparkles strokeWidth={1.2} size={36} />,
    accent: true,
  },
  {
    n: "03",
    title: "Motion & Film",
    blurb:
      "AI-assisted films, brand spots, product stories. Directed by humans, accelerated by machines.",
    icon: <Film strokeWidth={1.2} size={36} />,
  },
  {
    n: "04",
    title: "Interactive Web",
    blurb:
      "Sites, microsites and product pages built with WebGL, Next.js and real-time pipelines.",
    icon: <Layers strokeWidth={1.2} size={36} />,
    wide: true,
  },
  {
    n: "05",
    title: "Creative R&D",
    blurb:
      "Prototyping new tools, models, and workflows. Custom diffusion stacks, evaluation suites, design ops.",
    icon: <Cpu strokeWidth={1.2} size={36} />,
  },
  {
    n: "06",
    title: "Sound & Voice",
    blurb:
      "Sonic branding, generative scoring, and voice design for agents, products and films.",
    icon: <Volume2 strokeWidth={1.2} size={36} />,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-28 md:py-40 px-6 lg:px-10 mx-auto max-w-[1600px]"
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-16">
        <div>
          <Reveal>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-fg-muted">
              <span className="h-px w-8 bg-accent" />
              <span>Services · 06</span>
            </div>
          </Reveal>
          <RevealText
            as="h2"
            text="What we do, and why it works."
            className="mt-6 font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-tight max-w-4xl"
          />
        </div>
        <Reveal delay={0.3}>
          <p className="max-w-sm text-fg-muted leading-relaxed">
            A tight set of disciplines — not a menu. Every engagement is
            staffed by principals, priced for outcomes, and built on shared
            generative infrastructure.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 auto-rows-[minmax(260px,auto)]">
        {services.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className={[
              "group relative rounded-3xl border border-border p-8 md:p-10 overflow-hidden flex flex-col justify-between",
              s.tall ? "md:row-span-2" : "",
              s.wide ? "md:col-span-2" : "",
              s.accent ? "bg-accent text-bg border-accent" : "bg-bg-soft",
            ].join(" ")}
            data-cursor="hover"
          >
            <div
              className={[
                "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none",
                s.accent ? "" : "bg-gradient-to-br from-accent/0 via-accent/5 to-accent/10",
              ].join(" ")}
            />
            <div className="relative flex items-start justify-between">
              <span
                className={`font-mono text-xs tracking-[0.2em] ${s.accent ? "text-bg/70" : "text-fg-muted"}`}
              >
                ({s.n})
              </span>
              <span className={s.accent ? "text-bg" : "text-accent"}>{s.icon}</span>
            </div>
            <div className="relative mt-16">
              <h3 className="font-display text-3xl md:text-4xl tracking-tight leading-tight">
                {s.title}
              </h3>
              <p
                className={`mt-4 text-sm leading-relaxed max-w-sm ${s.accent ? "text-bg/80" : "text-fg-muted"}`}
              >
                {s.blurb}
              </p>
              <div
                className={`mt-8 inline-flex items-center gap-2 text-sm ${s.accent ? "text-bg" : "text-fg"}`}
              >
                <span className="h-px w-6 bg-current transition-all duration-500 group-hover:w-10" />
                <span className="tracking-tight">Learn more</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
