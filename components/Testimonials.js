"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { images } from "@/lib/assets";

const quotes = [
  { quote: "The most memorable rooms are the ones that feel composed, but never over-designed.", name: "The Yusra perspective", image: images.story },
  { quote: "Comfort earns its place when material, proportion, and daily life come together.", name: "Our design philosophy", image: images.living },
  { quote: "Luxury is not excess. It is the confidence that every detail belongs.", name: "Our curatorial approach", image: images.detail },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const quote = quotes[index];
  const move = (direction) => setIndex((index + direction + quotes.length) % quotes.length);

  return (
    <section className="section-space bg-stone/50">
      <div className="page-shell">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mx-auto flex h-20 w-36 items-center justify-center">
            {quotes.map((item, itemIndex) => (
              <div key={item.name} className={`relative -mx-3 size-16 overflow-hidden rounded-sm border-4 border-stone transition-all duration-500 ${itemIndex === index ? "z-10 scale-110 opacity-100" : "scale-90 opacity-45"}`}>
                <Image src={item.image.src} alt="" fill sizes="64px" className="object-cover grayscale" />
              </div>
            ))}
          </div>
          <blockquote className="mt-10 text-balance font-display text-[clamp(2.25rem,4.6vw,5rem)] font-light leading-[1.04] tracking-[-0.04em]">
            “{quote.quote}”
          </blockquote>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-taupe">{quote.name}</p>
          <div className="mt-10 flex justify-center gap-3">
            <button onClick={() => move(-1)} type="button" aria-label="Previous perspective" className="grid size-12 place-items-center rounded-full border border-ink/20 transition hover:border-ink hover:bg-ink hover:text-cream"><ArrowLeft size={17} /></button>
            <button onClick={() => move(1)} type="button" aria-label="Next perspective" className="grid size-12 place-items-center rounded-full border border-ink/20 transition hover:border-ink hover:bg-ink hover:text-cream"><ArrowRight size={17} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
