"use client";

import { motion } from "framer-motion";

const nav = {
  Discover: ["Work", "Identities", "Services", "Studio", "Process"],
  Contact: ["Paris", "Lisbon", "Mexico City", "hello@52hz.studio"],
  Ecosystem: ["Tools", "Lab", "Writing", "Careers"],
};

export default function Footer() {
  return (
    <footer className="relative bg-bg border-t border-border overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10 pt-20 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 pb-16">
          <div className="col-span-2 md:col-span-5 flex flex-col gap-6">
            <div className="font-display text-4xl tracking-tight">
              52hz<span className="text-accent">.</span>
            </div>
            <p className="text-fg-muted max-w-sm leading-relaxed text-sm">
              A creative studio tuned to the lowest audible frequencies of
              culture, technology and brand.
            </p>
            <div className="flex items-center gap-2 text-xs text-fg-muted font-mono">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
              <span>All systems resonant</span>
            </div>
          </div>

          {Object.entries(nav).map(([title, items]) => (
            <div
              key={title}
              className="md:col-span-2 flex flex-col gap-4"
            >
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-fg-muted">
                {title}
              </div>
              <ul className="flex flex-col gap-2">
                {items.map((i) => (
                  <li key={i}>
                    <a href="#" className="text-sm hover-accent">
                      {i}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-1 flex md:justify-end">
            <a
              href="#top"
              className="inline-flex items-center gap-2 text-sm hover-accent"
            >
              Top ↑
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative select-none -mx-6 lg:-mx-10"
        >
          <div className="font-display text-[clamp(5rem,25vw,26rem)] leading-[0.8] tracking-[-0.05em] text-center">
            <span className="text-fg">52</span>
            <span className="italic text-accent">hz</span>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-6 border-t border-border text-xs text-fg-muted font-mono">
          <div>© 2026 52hz Studio — All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover-accent">
              Privacy
            </a>
            <a href="#" className="hover-accent">
              Terms
            </a>
            <span>Crafted with noise &amp; signal.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
