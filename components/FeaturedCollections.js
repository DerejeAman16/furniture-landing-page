import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/lib/assets";
import { collections } from "@/lib/constants";

export function FeaturedCollections() {
  return (
    <section className="section-space bg-cream">
      <div className="page-shell">
        <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-taupe">Curated by room</p>
            <h2 className="section-title mt-4">A considered home, piece by piece.</h2>
          </div>
          <Link href="/catalog" className="text-link">
            View all collections <ArrowRight size={17} />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {collections.map((collection, index) => {
            const image = images[collection.imageKey];
            return (
              <Reveal key={collection.title} delay={index * 0.1}>
                <Link href={collection.href} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-stone">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.035]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
                    <span className="absolute bottom-5 right-5 grid size-11 place-items-center rounded-full bg-cream text-ink transition group-hover:bg-gold">
                      <ArrowRight size={18} />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-3xl">{collection.title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-ink/60">
                    {collection.description}
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
