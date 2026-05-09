"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Reveal, { RevealText } from "./reveal";

const IDENTITIES = [1, 2, 3, 4, 5].map((n) => ({
  src: `/identities/identity-${String(n).padStart(2, "0")}.webp`,
  alt: `Visual identity study — ${n}`,
}));

export default function Identities() {
  return (
    <section
      id="identities"
      className="relative py-28 md:py-40 px-6 lg:px-10 mx-auto max-w-[1600px]"
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-16">
        <div>
          <Reveal>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-fg-muted">
              <span className="h-px w-8 bg-accent" />
              <span>Visual Identities · 05</span>
            </div>
          </Reveal>
          <RevealText
            as="h2"
            text="Systems built to travel."
            className="mt-6 font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-tight max-w-4xl"
          />
        </div>
        <Reveal delay={0.2}>
          <p className="max-w-md text-fg-muted leading-relaxed">
            Selected mark-making, type and visual language explorations —
            pressure-tested across print, motion and AI pipelines before they
            ship.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
        {IDENTITIES.map((id, i) => (
          <motion.div
            key={id.src}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="group relative aspect-square rounded-2xl overflow-hidden border border-border bg-bg-soft"
            data-cursor="hover"
          >
            <Image
              src={id.src}
              alt={id.alt}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
              quality={80}
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/90">
                {String(i + 1).padStart(2, "0")} / {IDENTITIES.length}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
