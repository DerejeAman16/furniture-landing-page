import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

export function PageHero({ eyebrow, title, description, image }) {
  return (
    <section className="bg-ink text-cream">
      <div className="page-shell grid min-h-[560px] lg:grid-cols-2">
        <div className="flex items-center py-20 lg:pr-16">
          <Reveal>
            <p className="eyebrow text-gold">{eyebrow}</p>
            <h1 className="mt-6 font-display text-5xl leading-[1.02] sm:text-6xl">{title}</h1>
            <p className="mt-6 max-w-xl leading-7 text-cream/65">{description}</p>
          </Reveal>
        </div>
        <div className="relative min-h-[360px] lg:min-h-full">
          <Image src={image.src} alt={image.alt} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
        </div>
      </div>
    </section>
  );
}
