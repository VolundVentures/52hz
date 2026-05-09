"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Magnetic from "./magnetic";
import { ArrowUpRight } from "lucide-react";

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden py-28 md:py-40 px-6 lg:px-10"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(700px 400px at 50% 50%, rgba(198,255,61,0.18), transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-[1600px] relative">
        <div className="text-center flex flex-col items-center gap-10">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-fg-muted">
            <span className="h-px w-8 bg-accent" />
            <span>Start a project</span>
            <span className="h-px w-8 bg-accent" />
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(3rem,11vw,12rem)] leading-[0.9] tracking-[-0.04em] font-light"
          >
            Let&apos;s build
            <br />
            something <span className="italic text-accent">loud.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="max-w-xl text-fg-muted leading-relaxed"
          >
            Briefs, rebrands, platform launches, generative pipelines. If
            you&apos;re operating at the edge of AI and culture — we should
            talk.
          </motion.p>

          <Magnetic strength={0.35}>
            <a
              href="mailto:hello@52hz.studio"
              className="relative group inline-flex"
              data-cursor="hover"
            >
              <motion.div
                style={{ rotate }}
                className="absolute inset-0 rounded-full border border-accent/30"
              />
              <div className="relative h-60 w-60 md:h-72 md:w-72 rounded-full bg-accent text-bg grid place-items-center overflow-hidden">
                <div className="absolute inset-0 bg-accent-hover scale-0 group-hover:scale-100 rounded-full transition-transform duration-700 origin-center" />
                <div className="relative flex flex-col items-center gap-3">
                  <span className="font-display text-2xl md:text-3xl tracking-tight">
                    hello@52hz
                  </span>
                  <ArrowUpRight
                    size={32}
                    strokeWidth={1.4}
                    className="group-hover:rotate-45 transition-transform"
                  />
                </div>
              </div>
            </a>
          </Magnetic>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-3xl pt-10 border-t border-border">
            {[
              { l: "Email", v: "hello@52hz.studio" },
              { l: "Calendar", v: "cal.com/52hz" },
              { l: "Instagram", v: "@52hz.studio" },
              { l: "Dribbble", v: "52hz" },
            ].map((c) => (
              <div key={c.l} className="text-left">
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-fg-muted">
                  {c.l}
                </div>
                <div className="mt-1 text-sm hover-accent cursor-pointer">
                  {c.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
