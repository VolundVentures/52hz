"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { works, type Work } from "@/data/works";
import Reveal, { RevealText } from "./reveal";
import MediaTile from "./media-tile";
import { ArrowUpRight } from "lucide-react";

function WorkCard({ work, index }: { work: Work; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1, 1.06]);
  const offset = index % 2 === 1 ? "md:mt-24" : "";

  return (
    <motion.a
      ref={ref}
      href={`#work-${work.slug}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative block ${offset}`}
      data-cursor="hover"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-bg-soft border border-border">
        <motion.div style={{ y, scale }} className="absolute inset-0">
          <MediaTile
            media={work.cover}
            priority={index === 0}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 45vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors duration-700 pointer-events-none" />
        <div className="absolute inset-0 mix-blend-overlay opacity-20 noise pointer-events-none" />
        <div className="absolute top-5 left-5 right-5 flex items-start justify-between z-10">
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-white/90 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full">
            {work.category}
          </span>
          <span className="font-mono text-xs text-white/90 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full">
            {work.year}
          </span>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileHover={{ opacity: 1, scale: 1 }}
          className="absolute bottom-5 right-5 h-14 w-14 rounded-full bg-accent text-bg grid place-items-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:rotate-45 z-10"
        >
          <ArrowUpRight size={22} strokeWidth={1.6} />
        </motion.div>
      </div>
      <div className="mt-6 flex items-end justify-between gap-6">
        <div>
          <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-fg-muted">
            {work.client}
          </div>
          <h3 className="mt-1 font-display text-3xl md:text-4xl tracking-tight group-hover:text-accent transition-colors duration-500">
            {work.title}
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5 justify-end max-w-[40%]">
          {work.tags.map((t) => (
            <span
              key={t}
              className="font-mono text-[10px] tracking-widest uppercase border border-border rounded-full px-2.5 py-1 text-fg-muted"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.a>
  );
}

export default function Works() {
  return (
    <section
      id="work"
      className="relative py-28 md:py-40 px-6 lg:px-10 mx-auto max-w-[1600px]"
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-20">
        <div>
          <Reveal>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-fg-muted">
              <span className="h-px w-8 bg-accent" />
              <span>Selected Work · 2025–2026</span>
            </div>
          </Reveal>
          <RevealText
            as="h2"
            text="Projects that changed the frequency."
            className="mt-6 font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-tight max-w-4xl"
          />
        </div>
        <Reveal delay={0.2}>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 text-sm text-fg/80 hover-accent whitespace-nowrap"
          >
            <span>Start something similar</span>
            <span className="grid place-items-center h-10 w-10 rounded-full border border-border">
              <ArrowUpRight size={16} />
            </span>
          </a>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-20 md:gap-y-32">
        {works.map((w, i) => (
          <WorkCard key={w.id} work={w} index={i} />
        ))}
      </div>
    </section>
  );
}
