"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal, { RevealText } from "./reveal";
import Magnetic from "./magnetic";

const quotes = [
  {
    quote:
      "52hz rebuilt our creative stack from the brief inward. The work speaks — but honestly, the speed is what sold the board.",
    name: "Ines Laurent",
    role: "VP Brand, Kairo Labs",
  },
  {
    quote:
      "They're the rare studio that ships pixel-perfect identity AND a custom diffusion model in the same quarter. Genuine unicorns.",
    name: "Marcus Oduya",
    role: "CMO, Meridian Audio",
  },
  {
    quote:
      "We've worked with a lot of agencies. 52hz is the first one that treats our data like a creative asset, not a compliance problem.",
    name: "Priya Raman",
    role: "Founder, Haven Studio",
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const next = () => setI((p) => (p + 1) % quotes.length);
  const prev = () => setI((p) => (p - 1 + quotes.length) % quotes.length);
  const q = quotes[i];

  return (
    <section className="relative py-28 md:py-40 px-6 lg:px-10">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-14">
          <div>
            <Reveal>
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-fg-muted">
                <span className="h-px w-8 bg-accent" />
                <span>Words from clients</span>
              </div>
            </Reveal>
            <RevealText
              as="h2"
              text="Trusted by teams who ship."
              className="mt-6 font-display text-[clamp(2rem,5.5vw,4.5rem)] leading-[0.98] tracking-tight max-w-3xl"
            />
          </div>
          <div className="flex items-center gap-3">
            <Magnetic strength={0.3}>
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="grid place-items-center h-14 w-14 rounded-full border border-border hover:bg-accent hover:text-bg hover:border-accent transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
            </Magnetic>
            <Magnetic strength={0.3}>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="grid place-items-center h-14 w-14 rounded-full border border-border hover:bg-accent hover:text-bg hover:border-accent transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </Magnetic>
          </div>
        </div>

        <div className="relative min-h-[340px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start"
            >
              <div className="md:col-span-1 font-display text-8xl leading-none text-accent">
                &ldquo;
              </div>
              <div className="md:col-span-11">
                <p className="font-display font-light text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.15] tracking-tight">
                  {q.quote}
                </p>
                <div className="mt-10 flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-accent to-emerald-700" />
                  <div>
                    <div className="font-display text-xl">{q.name}</div>
                    <div className="text-sm text-fg-muted">{q.role}</div>
                  </div>
                </div>
              </div>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex items-center gap-2">
          {quotes.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Go to testimonial ${idx + 1}`}
              className={`h-1 transition-all duration-500 ${i === idx ? "w-10 bg-accent" : "w-6 bg-border"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
