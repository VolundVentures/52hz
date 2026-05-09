"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal, { RevealText } from "./reveal";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  const manifesto = [
    "We believe",
    "the next generation of",
    "iconic brands",
    "will be built",
    "by teams who treat",
    "models as collaborators,",
    "not as shortcuts.",
  ];

  return (
    <section
      id="studio"
      ref={ref}
      className="relative py-28 md:py-40 px-6 lg:px-10 overflow-hidden"
    >
      <div className="mx-auto max-w-[1600px] grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 flex flex-col gap-8">
          <Reveal>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-fg-muted">
              <span className="h-px w-8 bg-accent" />
              <span>The Studio</span>
            </div>
          </Reveal>

          <motion.div
            style={{ y: y1 }}
            className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-border bg-gradient-to-br from-stone-800 via-stone-900 to-black"
          >
            <div className="absolute inset-0 noise opacity-60" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/60">
                  52hz HQ
                </div>
                <div className="font-display text-2xl text-white mt-1">
                  Paris · Remote
                </div>
              </div>
              <div className="h-2 w-2 rounded-full bg-accent pulse-dot" />
            </div>
          </motion.div>

          <Reveal delay={0.2}>
            <p className="text-fg-muted leading-relaxed">
              Founded in 2017 as a motion studio, 52hz pivoted hard into
              generative tooling in 2023. Today we&apos;re 14 strategists,
              designers, directors and engineers working from Paris, Lisbon,
              and Mexico City.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-8 lg:pl-10 flex flex-col gap-16">
          <RevealText
            as="h2"
            text={manifesto.join(" ")}
            className="font-display font-light text-[clamp(2rem,5.5vw,5rem)] leading-[1.02] tracking-tight"
            delayStep={0.03}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <Reveal delay={0.1}>
              <div className="border-l border-border pl-6">
                <div className="font-mono text-xs tracking-[0.18em] uppercase text-fg-muted mb-3">
                  01 — Craft
                </div>
                <p className="text-fg/90 leading-relaxed">
                  A studio of generalists who went deep. Type, code, cinema,
                  sound, strategy. We pick collaborators for taste before
                  tooling.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="border-l border-accent pl-6">
                <div className="font-mono text-xs tracking-[0.18em] uppercase text-accent mb-3">
                  02 — Intelligence
                </div>
                <p className="text-fg/90 leading-relaxed">
                  We run our own evaluation stack across 40+ generative
                  models. When the right tool doesn&apos;t exist, we fine-tune
                  or build it.
                </p>
              </div>
            </Reveal>
          </div>

          <motion.div
            style={{ y: y2 }}
            className="relative h-[320px] rounded-3xl overflow-hidden border border-border bg-gradient-to-r from-lime-500/20 via-accent/40 to-emerald-700/30"
          >
            <div className="absolute inset-0 noise opacity-60" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <div className="font-mono text-xs tracking-[0.2em] uppercase text-bg/60">
                  Currently exploring
                </div>
                <div className="mt-3 font-display text-4xl md:text-5xl italic text-bg">
                  Real-time diffusion
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
