"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Compass, ArrowUpRight } from "lucide-react";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/packages", label: "Packages" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 glass-header shadow-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-white shadow-sm shadow-forest/20">
            <Compass size={20} strokeWidth={2.2} />
          </span>
          <span className="font-display text-xl font-bold leading-none text-ink">
            Namma Trails
            <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-forest">
              Tours &amp; Travels
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 xl:flex">
          {NAV.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-2 py-1 font-body text-sm font-medium transition-colors hover:text-forest ${
                  active ? "text-forest font-semibold" : "text-ink-soft"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 left-0 h-[2.5px] w-full rounded-full bg-marigold" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/packages"
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-forest hover:text-forest"
          >
            Explore Routes
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-white shadow-sm shadow-forest/20 transition-colors hover:bg-forest-deep"
          >
            Plan My Trip
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          aria-label="Toggle menu"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-ink shadow-xs lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-slate-200 bg-white/95 px-5 py-6 backdrop-blur-md lg:hidden">
          <nav className="flex flex-col gap-1.5">
            {NAV.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 font-body text-sm font-medium transition-colors ${
                    active
                      ? "bg-slate-100 font-semibold text-forest"
                      : "text-ink-soft hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="block rounded-xl bg-forest px-5 py-3 text-center text-sm font-semibold text-white shadow-sm"
            >
              Plan My Trip
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
