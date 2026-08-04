import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/lib/assets";

export function Hero() {
  return (
    <section className="ambient-dark fine-noise relative overflow-hidden text-cream">
      <div className="page-shell grid min-h-[calc(100svh-5rem)] items-center gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="relative z-10 lg:col-span-7">
          <Reveal>
            <p className="eyebrow text-gold">Elevated living in Ethiopia</p>
            <h1 className="mt-7 w-full max-w-6xl text-balance font-display text-[clamp(3rem,6.4vw,7.25rem)] font-light leading-[0.88] tracking-[-0.055em]">
              Rooms that feel{" "}
              <span className="inline-flex h-[0.58em] w-[1.3em] translate-y-[0.02em] overflow-hidden rounded-sm align-middle">
                <Image
                  src={images.detail.src}
                  alt=""
                  width={220}
                  height={100}
                  sizes="12vw"
                  className="h-full w-full object-cover"
                />
              </span>{" "}
              unmistakably yours.
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-8 max-w-lg text-base leading-7 text-cream/65 md:text-lg">
              Discover enduring furniture and considered interiors, brought to
              Ethiopia for homes that value beauty, comfort, and character.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/catalog" className="button-light">
                Explore collections
              </Link>
              <Link href="/showroom" className="button-outline-light">
                Visit our showroom
              </Link>
            </div>
          </Reveal>
          <div className="mt-12 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-cream/50">
            <ArrowDownRight size={17} className="text-gold" />
            Addis Ababa, Ethiopia
          </div>
        </div>

        <div className="relative min-h-[48vh] overflow-hidden lg:col-span-5 lg:min-h-[72vh]">
          <Image
            src={images.hero.src}
            alt={images.hero.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover grayscale-[12%] transition-transform duration-700 ease-out hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-ink/10" />
        </div>
      </div>
    </section>
  );
}
