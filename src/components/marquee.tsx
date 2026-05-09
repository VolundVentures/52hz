"use client";

import { Star } from "lucide-react";

const items = [
  "Brand Identity",
  "AI Film",
  "Generative Systems",
  "Interactive Web",
  "Motion Design",
  "Art Direction",
  "Sound Design",
  "Creative R&D",
];

export default function Marquee() {
  const doubled = [...items, ...items];
  return (
    <section className="relative border-y border-border py-6 bg-bg-soft overflow-hidden">
      <div className="flex whitespace-nowrap marquee-track">
        {doubled.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-8 px-8 font-display text-3xl md:text-5xl tracking-tight"
          >
            <span className={i % 2 === 1 ? "italic text-accent" : ""}>
              {item}
            </span>
            <Star
              size={28}
              strokeWidth={1}
              className="opacity-60 shrink-0"
              fill="currentColor"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
