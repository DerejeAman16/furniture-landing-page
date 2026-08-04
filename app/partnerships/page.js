import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Globe2, House } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PartnershipGallery } from "@/components/PartnershipGallery";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/lib/assets";

export const metadata = {
  title: "Ashley Furniture Partnership",
  description: "Learn about Yusra Home's official Ashley Furniture partnership in Ethiopia.",
};

const values = [
  { icon: Globe2, title: "Global breadth", text: "A world of coordinated furniture choices across every major room." },
  { icon: House, title: "Local perspective", text: "A Yusra Home experience shaped around how Ethiopian clients live." },
  { icon: BadgeCheck, title: "Official connection", text: "A trusted route to exploring Ashley Furniture in Ethiopia." },
];

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Yusra Home × Ashley"
        title="A global name, welcomed home."
        description="Yusra Home is proud to be the first official Ashley Furniture partner in Ethiopia—opening new possibilities for comfortable, coordinated living."
        image={images.ashleyRoom}
      />
      <PartnershipGallery />
      <section className="section-space bg-cream">
        <div className="page-shell">
          <Reveal className="grid gap-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="eyebrow text-taupe">Partnership spotlight</p>
              <h2 className="section-title mt-4">International scale meets personal service.</h2>
            </div>
            <div className="space-y-5 leading-7 text-ink/65">
              <p>Our partnership introduces Ethiopian homeowners and commercial clients to Ashley Furniture’s broad approach to complete-room living.</p>
              <p>At Yusra Home, that global choice is paired with attentive local guidance—from finding the right silhouette to building a room with balance and warmth.</p>
            </div>
          </Reveal>
          <div className="mt-16 grid gap-px bg-ink/10 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={index * 0.08} className="bg-cream p-8 md:p-10">
                  <Icon className="text-gold" size={28} strokeWidth={1.5} />
                  <h3 className="mt-6 font-display text-3xl">{value.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink/60">{value.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="bg-ink py-20 text-cream md:py-28">
        <div className="page-shell grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal className="relative aspect-[5/4] overflow-hidden">
            <Image src={images.detail.src} alt={images.detail.alt} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.12} className="lg:pl-10">
            <p className="eyebrow text-gold">Explore in person</p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Find your room’s starting point.</h2>
            <p className="mt-5 leading-7 text-cream/60">Visit Yusra Home in Addis Ababa to explore available Ashley-inspired room possibilities with our team.</p>
            <Link href="/showroom" className="button-light mt-8">Plan your visit <ArrowRight size={17} /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
