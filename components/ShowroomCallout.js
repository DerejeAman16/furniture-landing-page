import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/lib/assets";

export function ShowroomCallout() {
  return (
    <section className="bg-cream">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[440px]">
          <Image src={images.showroom.src} alt={images.showroom.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="flex items-center px-6 py-16 sm:px-10 lg:px-16 xl:px-24">
          <Reveal>
            <MapPin className="text-gold" size={25} />
            <p className="eyebrow mt-5 text-taupe">Visit us in Addis Ababa</p>
            <h2 className="mt-4 max-w-lg font-display text-4xl leading-tight sm:text-5xl">
              See it. Feel it. Make it yours.
            </h2>
            <p className="mt-5 max-w-lg leading-7 text-ink/60">
              Step into the Yusra Home experience and discover furniture at its
              most inspiring. Our team is ready to help shape your space.
            </p>
            <Link href="/showroom" className="button-dark mt-8">
              Plan your visit <ArrowRight size={17} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
