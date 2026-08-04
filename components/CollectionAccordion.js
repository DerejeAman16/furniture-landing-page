"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { images } from "@/lib/assets";

const rooms = [
  { name: "Living", image: images.living, href: "/catalog#living", detail: "Deep comfort and beautifully balanced silhouettes." },
  { name: "Dining", image: images.dining, href: "/catalog#dining", detail: "Gathering pieces with presence, warmth, and ease." },
  { name: "Bedroom", image: images.bedroom, href: "/catalog#bedroom", detail: "Quiet forms composed for genuine restoration." },
];

export function CollectionAccordion() {
  const [active, setActive] = useState(0);

  return (
    <section className="section-space bg-cream">
      <div className="page-shell">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="section-title">Three rooms. Endless ways to make them yours.</h2>
          <Link href="/catalog" className="text-link shrink-0">Explore every collection <ArrowUpRight size={17} /></Link>
        </div>
        <div className="mt-16 flex h-[640px] flex-col gap-2 overflow-hidden md:flex-row">
          {rooms.map((room, index) => (
            <article
              key={room.name}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className={`group relative min-h-40 cursor-pointer overflow-hidden transition-[flex] duration-700 ease-out ${active === index ? "flex-[3]" : "flex-1"}`}
            >
              <Image
                src={room.image.src}
                alt={room.image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-cream md:p-8">
                <p className="font-display text-4xl font-light tracking-[-0.03em]">{room.name}</p>
                <div className={`grid transition-all duration-500 ${active === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="mt-3 max-w-sm text-sm leading-6 text-cream/70">{room.detail}</p>
                    <Link href={room.href} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                      View collection <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
