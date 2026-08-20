import { Heart, ShieldCheck, Compass, Users, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import { STATS } from "@/lib/data";

export const metadata = {
  title: "About Us | Namma Trails Tours & Travels",
  description:
    "How Namma Trails Tours & Travels started in Bengaluru and grew into a trusted tours and car rental desk across South India.",
};

const TIMELINE = [
  {
    year: "2014",
    title: "Two cars, one office in Indiranagar",
    desc: "Started with a pair of sedans doing airport drops for a handful of regular clients around Indiranagar and Domlur.",
  },
  {
    year: "2017",
    title: "First fixed-departure hill packages",
    desc: "Coorg and Ooty weekend packages launched after repeated requests from regular airport-transfer customers.",
  },
  {
    year: "2020",
    title: "Driver verification programme",
    desc: "Formalised background checks, mountain route training, and a shared code of conduct across every partner driver.",
  },
  {
    year: "2023",
    title: "Corporate travel desk",
    desc: "Began managing fleet bookings for company offsites and recurring employee transport contracts.",
  },
  {
    year: "Today",
    title: "45,000+ trips, one city desk",
    desc: "Still headquartered in Bengaluru, still managing every detail ourselves — just with a much bigger fleet behind us.",
  },
];

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Say the real price once",
    desc: "The quote you get is the bill you pay. No last-mile add-ons for toll, parking or driver allowance.",
  },
  {
    icon: Compass,
    title: "Plan it like it's ours",
    desc: "Every itinerary is built by someone who has personally driven or ridden that route, not copied off a template.",
  },
  {
    icon: Users,
    title: "One point of contact",
    desc: "From the first enquiry to the drop-off, you deal with the same desk — not a rotating call centre.",
  },
  {
    icon: Heart,
    title: "Treat the car like a guest's",
    desc: "Clean, fuelled and checked before every pickup, whether it's a two-hour airport run or a four-day tour.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-10 sm:px-8 sm:pt-16">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-forest">
            About Namma Trails
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
            A Bengaluru desk that manages every detail directly.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
            Namma Trails Tours &amp; Travels started in 2014 as a two-car
            airport transfer service run out of a single room in Indiranagar.
            Twelve years on, we run fixed-departure hill packages, custom
            family trips and a verified driver fleet across Karnataka,
            Kerala, Tamil Nadu and Goa — still from the same city desk.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-12 sm:px-8">
        <Reveal className="overflow-hidden rounded-3xl border border-slate-200 shadow-md">
          <img
            src="/images/hero.jpg"
            alt="Namma Trails Travel Desk"
            className="h-64 w-full object-cover sm:h-96"
          />
        </Reveal>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-200 bg-white py-8">
        <Reveal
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

      {/* Timeline */}
      <section className="mx-auto max-w-4xl px-5 py-20 sm:px-8">
        <Reveal className="max-w-xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-forest">
            The Route So Far
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
            Twelve years, one road at a time.
          </h2>
        </Reveal>

        <div className="mt-12 space-y-4">
          {TIMELINE.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.03}>
              <div className="flex gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <div className="w-16 shrink-0 font-mono text-sm font-bold text-forest sm:w-24">
                  {t.year}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">{t.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{t.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-100/70 border-t border-slate-200 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-forest">
              How We Operate
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
              Four things we don&apos;t compromise on.
            </h2>
          </Reveal>

          <Reveal
            stagger={0.08}
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-forest font-bold shadow-2xs">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-soft">{desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
