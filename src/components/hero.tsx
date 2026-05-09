"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Magnetic from "./magnetic";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const headline = [
    { word: "Creative", italic: false },
    { word: "studio", italic: true },
    { word: "for", italic: false },
    { word: "AI-native", italic: false },
    { word: "brands", italic: true },
  ];

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-screen w-full overflow-hidden pt-32 pb-20 noise"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(800px 400px at 20% 10%, rgba(198,255,61,0.08), transparent 60%), radial-gradient(600px 300px at 80% 80%, rgba(198,255,61,0.05), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <motion.div
        style={{ y, opacity }}
        className="mx-auto max-w-[1600px] px-6 lg:px-10"
      >
        <div className="flex items-center gap-3 mb-10">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-fg-muted">
            Portfolio · v2026
          </span>
        </div>

        <h1 className="font-display text-[clamp(3rem,11vw,12rem)] leading-[0.92] tracking-[-0.04em] font-light">
          {headline.map((part, i) => (
            <span
              key={i}
              className="inline-block overflow-hidden align-bottom mr-[0.18em]"
            >
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 1.1,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.3 + i * 0.08,
                }}
                className={`inline-block ${part.italic ? "italic font-normal text-accent" : ""}`}
              >
                {part.word}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="md:col-span-5 text-lg md:text-xl text-fg-muted max-w-xl leading-relaxed"
          >
            We are 52hz — a multidisciplinary studio fusing generative
            intelligence with craft. Brand systems, films, and interactive
            products that resonate at frequencies the market hasn&apos;t heard
            yet.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.8 }}
            className="md:col-span-4 md:col-start-9 flex flex-col gap-4"
          >
            <Magnetic strength={0.3}>
              <a
                href="#work"
                className="group inline-flex items-center justify-between gap-6 rounded-full bg-accent text-bg pl-6 pr-2 py-2 font-medium tracking-tight hover:bg-accent-hover transition-colors"
              >
                <span>Explore selected work</span>
                <span className="grid place-items-center h-10 w-10 rounded-full bg-bg text-accent group-hover:rotate-45 transition-transform">
                  <ArrowUpRight size={18} strokeWidth={1.6} />
                </span>
              </a>
            </Magnetic>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 px-6 py-3 text-sm text-fg/70 hover-accent"
            >
              <span className="h-px w-8 bg-fg/40" />
              Start a project
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8 border-t border-border pt-10"
        >
          {[
            { v: "120+", l: "Projects shipped" },
            { v: "32", l: "Industry awards" },
            { v: "9", l: "Years operating" },
            { v: "∞", l: "Loops rendered" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-4xl md:text-5xl tracking-tight">
                {s.v}
              </div>
              <div className="mt-2 text-xs uppercase tracking-[0.18em] text-fg-muted">
                {s.l}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs uppercase tracking-[0.18em] text-fg-muted"
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
