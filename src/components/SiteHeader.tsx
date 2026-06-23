"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, MapPin } from "lucide-react";

const links = [
  { href: "/map", label: "Map" },
  { href: "/guide", label: "Design Guide" },
  { href: "/report", label: "Report an Issue" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2 font-display text-xl tracking-tight">
          <MapPin className="h-5 w-5 text-clay" strokeWidth={2.5} />
          <span>
            POPS <span className="text-clay">Field Guide</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-[15px] font-medium sm:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-ink/80 transition hover:text-clay">
              {l.label}
            </Link>
          ))}
          <Link
            href="/map"
            className="rounded-full bg-ink px-5 py-2.5 text-cream transition hover:bg-clay"
          >
            Explore the Map
          </Link>
        </nav>

        <button
          aria-label="Toggle menu"
          className="sm:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-line bg-cream px-5 py-4 sm:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-base font-medium hover:bg-cream-deep"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
