import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/lib/assets";

export const metadata = {
  title: "Our Story",
  description: "Discover Yusra Home's approach to warm, enduring furniture and interiors in Ethiopia.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="A more personal expression of home."
        description="Yusra Home was created around a simple belief: a beautiful home should tell your story and support the way you truly live."
        image={images.story}
      />
      <section className="section-space bg-cream">
        <div className="page-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-taupe">Our philosophy</p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Warmth before trend. Character before convention.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-display text-2xl leading-relaxed text-ink/85">We curate rooms with an eye for proportion, texture, comfort, and the quiet details that make a space feel complete.</p>
            <div className="mt-8 grid gap-8 border-t border-ink/15 pt-8 sm:grid-cols-2">
              <div><span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">01</span><h3 className="mt-3 font-display text-2xl">Considered choice</h3><p className="mt-2 text-sm leading-6 text-ink/60">Pieces selected to work beautifully together and live well over time.</p></div>
              <div><span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">02</span><h3 className="mt-3 font-display text-2xl">A local welcome</h3><p className="mt-2 text-sm leading-6 text-ink/60">A premium experience grounded in genuine Ethiopian hospitality.</p></div>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-stone/60">
        <div className="page-shell grid lg:grid-cols-2 lg:items-center">
          <div className="relative min-h-[520px]">
            <Image src={images.lounge.src} alt={images.lounge.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <Reveal className="px-0 py-16 lg:px-16 lg:py-20">
            <p className="eyebrow text-taupe">Our promise</p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">From an inspiring piece to a complete room.</h2>
            <p className="mt-5 leading-7 text-ink/60">Whether you arrive with a full vision or a blank canvas, our team helps you make decisions with clarity and confidence.</p>
            <Link href="/contact" className="button-dark mt-8">Start a conversation <ArrowRight size={17} /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
