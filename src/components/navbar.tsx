"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "./magnetic";
import { cn } from "@/lib/utils";

const links = [
  { label: "Work", href: "#work" },
  { label: "Identities", href: "#identities" },
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#studio" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "py-3 backdrop-blur-xl bg-bg/70 border-b border-border"
            : "py-6 bg-transparent"
        )}
      >
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2 group">
            <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full border border-border overflow-hidden">
              <span className="absolute inset-0 bg-accent/0 group-hover:bg-accent transition-colors duration-300" />
              <span className="relative font-display text-sm font-bold tracking-tight">
                52
              </span>
            </span>
            <span className="font-display text-lg tracking-tight font-medium">
              52hz
              <span className="text-accent">.</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Magnetic key={l.href} strength={0.25}>
                <a
                  href={l.href}
                  className="px-4 py-2 text-sm tracking-tight text-fg/80 hover-accent relative group"
                >
                  {l.label}
                  <span className="absolute left-4 right-4 -bottom-0.5 h-px bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </a>
              </Magnetic>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Magnetic strength={0.4}>
              <a
                href="#contact"
                className="hidden md:inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm hover:bg-accent hover:text-bg hover:border-accent transition-colors"
              >
                <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                Available · 2026
              </a>
            </Magnetic>

            <button
              aria-label="Menu"
              onClick={() => setOpen(true)}
              className="md:hidden flex flex-col gap-1.5 p-3"
            >
              <span className="block h-px w-6 bg-fg" />
              <span className="block h-px w-6 bg-fg" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] bg-bg flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-6 border-b border-border">
              <span className="font-display text-lg">
                52hz<span className="text-accent">.</span>
              </span>
              <button
                onClick={() => setOpen(false)}
                className="text-sm tracking-tight"
              >
                Close
              </button>
            </div>
            <nav className="flex-1 flex flex-col justify-center px-6 gap-4">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                  className="font-display text-5xl tracking-tight hover-accent"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
