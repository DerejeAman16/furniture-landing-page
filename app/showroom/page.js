import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/lib/assets";

export const metadata = {
  title: "Addis Ababa Showroom",
  description: "Plan a visit to the Yusra Home furniture showroom in Addis Ababa.",
};

export default function ShowroomPage() {
  return (
    <>
      <PageHero
        eyebrow="The showroom"
        title="Experience Yusra Home in person."
        description="Walk through inspiring room settings, experience materials and comfort firsthand, and explore possibilities with our team."
        image={images.showroom}
      />
      <section id="visit" className="section-space scroll-mt-24 bg-cream">
        <div className="page-shell grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-taupe">Plan your visit</p>
            <h2 className="section-title mt-4">Your next room begins here.</h2>
            <p className="mt-6 max-w-xl leading-7 text-ink/60">Browse at your own pace or speak with a Yusra Home stylist about the dimensions, mood, and purpose of your space.</p>
            <Link href="/contact" className="button-dark mt-8">Arrange a consultation <ArrowRight size={17} /></Link>
          </Reveal>
          <Reveal delay={0.1} className="border-y border-ink/15">
            <div className="flex gap-5 border-b border-ink/15 py-7"><MapPin className="shrink-0 text-gold" size={24} /><div><h3 className="font-display text-2xl">Location</h3><p className="mt-2 text-sm leading-6 text-ink/60">Addis Ababa, Ethiopia<br /><span className="text-xs italic">Exact address to be confirmed</span></p></div></div>
            <div className="flex gap-5 py-7"><Clock3 className="shrink-0 text-gold" size={24} /><div><h3 className="font-display text-2xl">Opening hours</h3><p className="mt-2 text-sm leading-6 text-ink/60">Showroom hours will be published after verification.</p></div></div>
          </Reveal>
        </div>
      </section>
      <section className="bg-stone/60 pb-20 md:pb-28">
        <div className="page-shell">
          <Reveal className="relative min-h-[480px] overflow-hidden">
            <Image src={images.living.src} alt={images.living.alt} fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-ink/10 to-transparent" />
            <div className="absolute inset-y-0 left-0 flex max-w-xl items-center p-8 text-cream sm:p-14">
              <div><p className="eyebrow text-gold">What to expect</p><h2 className="mt-4 font-display text-4xl sm:text-5xl">More than a furniture display.</h2><p className="mt-5 leading-7 text-cream/70">Discover composed settings that help you see scale, combinations, and the feeling each piece can bring to a room.</p></div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
