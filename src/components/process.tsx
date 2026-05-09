"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal, { RevealText } from "./reveal";

const steps = [
  {
    n: "01",
    title: "Signal",
    blurb:
      "Week 1–2. We dig through audience data, product telemetry and cultural inputs until the true brief surfaces.",
    outputs: ["Strategic brief", "Opportunity map", "Creative territories"],
  },
  {
    n: "02",
    title: "Compose",
    blurb:
      "Week 3–6. Directors, designers and engineers build in parallel. Generative pipelines are stood up early.",
    outputs: ["Identity direction", "Motion language", "Custom model(s)"],
  },
  {
    n: "03",
    title: "Amplify",
    blurb:
      "Week 7+. We ship, measure and iterate. Every launch is instrumented from day one.",
    outputs: ["Live production", "Analytics loop", "Evolution roadmap"],
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const lineScale = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  return (
    <section
      id="process"
      className="relative py-28 md:py-40 bg-bg-soft border-y border-border"
    >
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-20">
          <div>
            <Reveal>
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-fg-muted">
                <span className="h-px w-8 bg-accent" />
                <span>Process · 03 phases</span>
              </div>
            </Reveal>
            <RevealText
              as="h2"
              text="From signal to scale."
              className="mt-6 font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-tight"
            />
          </div>
        </div>

        <div ref={ref} className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-px md:-translate-x-1/2" />
          <motion.div
            style={{ scaleY: lineScale, originY: 0 }}
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-accent -translate-x-px md:-translate-x-1/2"
          />

          <div className="flex flex-col gap-28">
            {steps.map((step, i) => {
              const right = i % 2 === 1;
              return (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-15% 0px" }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className={`grid grid-cols-1 md:grid-cols-2 gap-10 items-center ${right ? "md:[&>*:first-child]:order-2" : ""}`}
                >
                  <div className={`relative pl-10 md:pl-0 ${right ? "md:pl-16" : "md:pr-16 md:text-right md:items-end md:flex md:flex-col"}`}>
                    <div className="absolute left-0 md:left-auto md:right-[-1.5rem] top-2 -translate-x-1/2 md:translate-x-0 h-3 w-3 rounded-full bg-accent ring-4 ring-bg-soft" style={right ? { left: "-1.5rem", right: "auto", transform: "translateX(-50%)" } : {}} />
                    <div className="font-mono text-xs tracking-[0.18em] uppercase text-fg-muted">
                      Phase · {step.n}
                    </div>
                    <h3 className="mt-4 font-display text-5xl md:text-6xl tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-5 text-fg-muted leading-relaxed max-w-md">
                      {step.blurb}
                    </p>
                  </div>
                  <div className={`pl-10 md:pl-0 ${right ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                    <div className="font-mono text-xs tracking-[0.18em] uppercase text-fg-muted mb-4">
                      Key outputs
                    </div>
                    <ul className={`flex flex-col gap-2 ${right ? "md:items-end" : ""}`}>
                      {step.outputs.map((o) => (
                        <li
                          key={o}
                          className="inline-flex items-center gap-3 text-fg"
                        >
                          <span className="h-px w-6 bg-accent" />
                          <span className="tracking-tight">{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
