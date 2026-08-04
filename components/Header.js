"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { navigation } from "@/lib/constants";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-stone bg-cream/90 backdrop-blur-md">
      <div className="page-shell flex h-20 items-center justify-between md:h-24">
        <Link href="/" aria-label="Yusra Home, home page">
          <Logo priority />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${pathname === item.href ? "text-ink after:scale-x-100" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link href="/contact" className="button-dark">
            Speak with a stylist
          </Link>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center border border-ink/15 text-ink lg:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-ink/10 bg-cream px-6 py-7 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-ink/10 py-4 font-display text-2xl"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="button-dark mt-6 w-full">
              Speak with a stylist
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
