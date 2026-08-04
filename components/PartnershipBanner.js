import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function PartnershipBanner() {
  return (
    <section className="bg-gold text-ink">
      <Reveal className="page-shell grid gap-7 py-10 md:grid-cols-[1fr_auto] md:items-center md:py-12">
        <div>
          <p className="eyebrow">A landmark partnership</p>
          <h2 className="mt-3 max-w-4xl font-display text-3xl leading-tight md:text-5xl">
            The first official Ashley Furniture partner in Ethiopia.
          </h2>
        </div>
        <Link
          href="/partnerships"
          className="group inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em]"
        >
          Discover the partnership
          <span className="grid size-11 place-items-center rounded-full border border-ink/40 transition group-hover:bg-ink group-hover:text-gold">
            <ArrowUpRight size={18} />
          </span>
        </Link>
      </Reveal>
    </section>
  );
}
