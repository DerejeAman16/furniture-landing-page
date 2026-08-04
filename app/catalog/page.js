import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/lib/assets";

export const metadata = {
  title: "Furniture Collections",
  description: "Explore living, dining, bedroom, and accent furniture curated by Yusra Home.",
};

const categories = [
  { id: "living", name: "Living room", text: "Sofas, sectionals, occasional tables, and accents designed around real life.", image: images.living },
  { id: "dining", name: "Dining", text: "Tables, chairs, and storage that set the scene for every gathering.", image: images.dining },
  { id: "bedroom", name: "Bedroom", text: "Beds, dressers, and nightstands composed for a restful retreat.", image: images.bedroom },
  { id: "accents", name: "Accents & décor", text: "The finishing pieces that bring warmth, rhythm, and individuality.", image: images.decor },
];

export default function CatalogPage() {
  return (
    <>
      <PageHero
        eyebrow="The collection"
        title="Every room, beautifully resolved."
        description="Explore furniture selected for its balance of comfort, craftsmanship, and enduring style."
        image={images.lounge}
      />
      <section className="section-space bg-cream">
        <div className="page-shell">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-taupe">Shop by room</p>
            <h2 className="section-title mt-4">Begin with how you want to live.</h2>
          </Reveal>
          <div className="mt-14 grid gap-x-7 gap-y-14 md:grid-cols-2">
            {categories.map((category, index) => (
              <Reveal key={category.id} delay={(index % 2) * 0.08}>
                <article id={category.id} className="scroll-mt-32">
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                    <Image src={category.image.src} alt={category.image.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-700 hover:scale-[1.025]" />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-6">
                    <div>
                      <h2 className="font-display text-3xl sm:text-4xl">{category.name}</h2>
                      <p className="mt-2 max-w-lg text-sm leading-6 text-ink/60">{category.text}</p>
                    </div>
                    <Link href="/contact" aria-label={`Enquire about ${category.name}`} className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-ink/20 transition hover:border-gold hover:bg-gold">
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-gold py-16 text-center">
        <div className="page-shell">
          <p className="eyebrow">Need a considered eye?</p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl sm:text-5xl">Let us help you bring the whole room together.</h2>
          <Link href="/contact" className="button-dark mt-8">Speak with a stylist <ArrowRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
