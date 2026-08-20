"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { ArrowUpRight, MapPin, Compass, ShieldCheck, Sparkles } from "lucide-react";

export default function HomeHero() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".hero-eyebrow", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6 })
        .fromTo(
          ".hero-line",
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, duration: 0.85, stagger: 0.12 },
          "-=0.3"
        )
        .fromTo(
          ".hero-sub",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.4"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
          "-=0.4"
        )
        .fromTo(
          ".hero-ticket",
          { opacity: 0, x: 60, rotate: 4 },
          { opacity: 1, x: 0, rotate: -2, duration: 1 },
          "-=0.9"
        );

      gsap.to(".hero-ticket", {
        y: -10,
        rotate: -1,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.4,
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50/80 to-slate-100/50 py-12 sm:py-16 lg:py-24 border-b border-slate-200">
      {/* Background Accent Decorative Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-emerald-200/30 to-amber-200/20 blur-3xl rounded-full pointer-events-none" />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <div className="hero-eyebrow inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-4 py-1.5 font-mono text-xs font-semibold text-forest shadow-2xs">
            <MapPin size={13} className="text-forest" />
            <span>Bengaluru Travel Desk · South India Routes</span>
          </div>

          <h1 className="mt-6 font-display text-[2.75rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            <span className="hero-line block">Namma roads,</span>
            <span className="hero-line block text-forest">
              namma <span className="underline decoration-marigold decoration-wavy decoration-2">trails</span>,
            </span>
            <span className="hero-line block">planned properly.</span>
          </h1>

          <p className="hero-sub mt-6 max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">
            Bengaluru&apos;s trusted tours &amp; travel desk — booking hill escapes, heritage trails, and dependable cars with driver. Issued like a proper itinerary with guaranteed transparent pricing.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/packages"
              className="hero-cta inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-forest/20 transition-all hover:bg-forest-deep"
            >
              Browse Tour Packages
              <ArrowUpRight size={16} />
            </Link>
            <Link
              href="/services"
              className="hero-cta inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:border-forest hover:text-forest"
            >
              Car Rental Rates
            </Link>
          </div>

          <div className="hero-cta mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs font-semibold text-slate-600 border-t border-slate-200 pt-6">
            <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-forest" /> 12+ Years Operating</span>
            <span className="hidden sm:inline text-slate-300">·</span>
            <span>60+ Verified Drivers</span>
            <span className="hidden sm:inline text-slate-300">·</span>
            <span>45,000+ Trips Issued</span>
          </div>
        </div>

        {/* Floating Hero Ticket Card with Travel Photography */}
        <div className="hero-ticket relative mx-auto w-full max-w-md rotate-[-2deg] rounded-3xl border border-slate-200 bg-white p-3 shadow-xl">
          <div className="ticket-notch overflow-hidden rounded-2xl relative h-56 sm:h-64">
            <img
              src="/images/coorg.jpg"
              alt="Coorg Coffee Estate Trail"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
            <div className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] font-bold text-forest shadow-xs">
              ★ 4.9 Featured Route
            </div>
            <div className="absolute bottom-3 left-4 right-4 text-white">
              <p className="font-mono text-[11px] font-semibold text-amber-300">BLR → COO</p>
              <p className="font-display text-lg font-bold">Coorg Coffee Country</p>
            </div>
          </div>

          <div className="flex items-center justify-between px-4 pt-4 font-mono text-sm">
            <div>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">FROM</p>
              <p className="text-base font-bold text-ink">BLR (Bengaluru)</p>
            </div>
            <div className="flex-1 px-3">
              <div className="relative h-px w-full bg-slate-200">
                <span className="route-dot absolute right-0 top-1/2 -translate-y-1/2" />
              </div>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">TO</p>
              <p className="text-base font-bold text-forest">COO (Coorg)</p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-dashed border-slate-200 px-4 py-3 text-xs text-ink-soft">
            <span>DRIVER: VERIFIED</span>
            <span>DURATION: 3D/2N</span>
            <span className="font-bold text-clay">CONFIRMED</span>
          </div>
        </div>
      </div>
    </section>
  );
}
