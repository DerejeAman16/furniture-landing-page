import Link from "next/link";
import { ArrowUpRight, Instagram, MapPin } from "lucide-react";
import { Logo } from "@/components/Logo";
import { footerGroups } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="page-shell">
        <div className="grid gap-12 border-b border-cream/15 py-16 md:grid-cols-[1.25fr_0.75fr_0.75fr] lg:py-20">
          <div>
            <Logo className="brightness-0 invert mix-blend-normal" />
            <p className="mt-5 max-w-md font-display text-3xl leading-tight">
              Furniture for a life beautifully considered.
            </p>
            <p className="mt-5 max-w-sm text-sm leading-6 text-cream/55">
              Yusra Home brings a warm, international perspective to furniture and
              interiors in Ethiopia.
            </p>
          </div>
          {footerGroups.map((group) => (
            <div key={group.title}>
              <p className="eyebrow text-gold">{group.title}</p>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link className="text-sm text-cream/65 transition hover:text-cream" href={link.href}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-5 py-7 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Yusra Home. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-2"><MapPin size={14} /> Addis Ababa</span>
            <a href="#" aria-label="Yusra Home on Instagram" className="transition hover:text-gold">
              <Instagram size={16} />
            </a>
            <Link href="/contact" className="inline-flex items-center gap-1 transition hover:text-gold">
              Contact <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
