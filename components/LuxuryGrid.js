import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/lib/assets";

const tiles = [
  { image: images.lounge, className: "md:col-span-7 md:row-span-2", label: "Quiet luxury" },
  { image: images.detail, className: "md:col-span-5", label: "Natural texture" },
  { image: images.decor, className: "md:col-span-5", label: "Considered detail" },
];

export function LuxuryGrid() {
  return (
    <section className="section-space bg-stone/50">
      <div className="page-shell">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-taupe">The Yusra point of view</p>
          <h2 className="section-title mt-4">Luxury that invites you to live.</h2>
          <p className="mt-5 text-base leading-7 text-ink/60">
            We believe beautiful spaces should feel generous, personal, and entirely
            at ease—never precious, always welcoming.
          </p>
        </Reveal>
        <div className="mt-16 grid grid-flow-dense gap-0 md:h-[720px] md:grid-cols-12 md:grid-rows-2">
          {tiles.map((tile, index) => (
            <Reveal key={tile.label} delay={index * 0.08} className={tile.className}>
              <div className="group relative h-full min-h-[340px] overflow-hidden">
                <Image
                  src={tile.image.src}
                  alt={tile.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                <p className="absolute bottom-6 left-6 font-display text-2xl text-white">
                  {tile.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
