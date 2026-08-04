import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/lib/assets";

export function AshleyShowcase() {
  return (
    <section className="section-space overflow-hidden bg-ink text-cream">
      <div className="page-shell grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <Reveal className="relative">
          <div className="relative aspect-[6/5] overflow-hidden">
            <Image
              src={images.ashleyRoom.src}
              alt={images.ashleyRoom.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 right-4 w-48 bg-gold p-5 text-ink sm:right-8 sm:w-60 sm:p-7">
            <p className="font-display text-3xl">Ashley</p>
            <p className="mt-2 text-xs uppercase leading-5 tracking-[0.18em]">
              Global design, now closer to home
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="lg:pl-8">
          <div className="flex items-center gap-2 text-gold">
            <BadgeCheck size={19} />
            <p className="eyebrow">Official partnership</p>
          </div>
          <h2 className="mt-5 font-display text-4xl leading-[1.08] sm:text-5xl">
            World-renowned comfort. A distinctly Ethiopian welcome.
          </h2>
          <p className="mt-6 max-w-lg leading-7 text-cream/65">
            Through our official partnership with Ashley Furniture, Yusra Home
            brings an expansive world of coordinated living, dining, and bedroom
            possibilities to Ethiopia.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 border-y border-cream/15 py-6 text-sm text-cream/70">
            <span>Living room collections</span>
            <span>Bedroom collections</span>
            <span>Dining furniture</span>
            <span>Accents &amp; décor</span>
          </div>
          <Link href="/partnerships" className="button-light mt-8">
            Our Ashley story <ArrowUpRight size={17} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
