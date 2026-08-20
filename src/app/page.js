import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Clock3, Wallet, MapPinned, Compass, Star } from "lucide-react";
import HomeHero from "@/components/HomeHero";
import Reveal from "@/components/Reveal";
import TicketCard from "@/components/TicketCard";
import RoutePath from "@/components/RoutePath";
import { PACKAGES, SERVICES, TESTIMONIALS, STATS } from "@/lib/data";

const WHY = [
  {
    icon: ShieldCheck,
    title: "Verified Drivers Only",
    desc: "Every driver is background-checked, badge-carrying, and briefed on your specific route in advance.",
  },
  {
    icon: Wallet,
    title: "No Surprise Billing",
    desc: "Toll, parking, driver allowance — quoted upfront, so the fare you're told is the exact number you pay.",
  },
  {
    icon: Clock3,
    title: "On-Time, Tracked",
    desc: "Flight and train timings tracked for pickups. Cars arrive 10–15 minutes early as standard.",
  },
  {
    icon: MapPinned,
    title: "Bengaluru Born",
    desc: "Twelve years of routing out of this city — we know which ghat road to avoid after monsoon rain.",
  },
];

export default function Home() {
  return (
    <>
      <HomeHero />

      {/* Stats strip */}
      <section className="border-b border-slate-200 bg-white py-8">
        <Reveal
          as="div"
          stagger={0.08}
          className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 sm:px-8 lg:grid-cols-4"
        >
          {STATS.map((s) => (
            <div key={s.label} className="text-center lg:text-left">
              <p className="font-display text-3xl font-bold text-forest sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-xs font-semibold text-ink-soft uppercase tracking-wider font-mono">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Why us */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal className="max-w-xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-forest">
            Why Travel With Us
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
            Booked like a flight, driven like a friend&apos;s car.
          </h2>
        </Reveal>

        <Reveal
          stagger={0.08}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {WHY.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="card-hover rounded-3xl border border-slate-200 bg-white p-7 shadow-xs"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-forest font-bold shadow-2xs">
                <Icon size={22} />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-ink">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-soft">{desc}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Route path divider */}
      <section className="py-4 bg-slate-50 border-y border-slate-200">
        <RoutePath labelStart="Bengaluru Desk" labelEnd="Wherever the Road Leads" />
      </section>

      {/* Services preview with Real Photography */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-forest">
              What We Run
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
              Tours, transfers and cars on call.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-forest-deep transition-colors"
          >
            All Services <ArrowUpRight size={15} />
          </Link>
        </Reveal>

        <Reveal
          stagger={0.08}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.slice(0, 3).map((s) => (
            <div
              key={s.title}
              className="group card-hover overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={s.image}
                  alt={s.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] font-bold text-forest shadow-xs">
                  {s.title}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-soft">{s.desc}</p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                  <Link href="/services" className="text-xs font-semibold text-forest inline-flex items-center gap-1 hover:underline">
                    View Rates <ArrowUpRight size={12} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Featured packages in modern light slate section */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-marigold">
                Featured Packages
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                Weekend-worthy, boarding-pass ready.
              </h2>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-marigold hover:text-white transition-colors"
            >
              See All Packages <ArrowUpRight size={15} />
            </Link>
          </Reveal>

          <Reveal
            stagger={0.1}
            className="mt-10 grid gap-6 lg:grid-cols-2"
          >
            {PACKAGES.slice(0, 4).map((pkg) => (
              <TicketCard key={pkg.destination} pkg={pkg} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* Testimonials preview */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal className="max-w-xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-forest">
            From The Passenger Seat
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
            Postcards from recent trips.
          </h2>
        </Reveal>

        <Reveal
          stagger={0.08}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {TESTIMONIALS.slice(0, 3).map((t) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs"
            >
              <div>
                <div className="flex gap-1 text-marigold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <blockquote className="mt-4 font-display text-base font-bold leading-relaxed text-ink">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 font-mono text-xs font-bold text-forest">
                  {t.initials}
                </span>
                <span>
                  <span className="block text-sm font-bold text-ink">{t.name}</span>
                  <span className="block text-xs text-ink-soft">{t.trip}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 sm:px-8">
        <Reveal className="mx-auto flex max-w-6xl flex-col items-center gap-6 rounded-3xl border border-emerald-200 bg-emerald-50/80 px-8 py-14 text-center shadow-xs">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-forest">
            Ready When You Are
          </p>
          <h2 className="max-w-2xl font-display text-3xl font-bold text-ink sm:text-4xl">
            Tell us your dates and destination — we&apos;ll issue the itinerary.
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-8 py-4 text-sm font-semibold text-white shadow-md shadow-forest/20 transition-all hover:bg-forest-deep"
          >
            Plan My Trip Now
            <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
