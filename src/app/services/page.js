import Link from "next/link";
import { ArrowUpRight, Car, Users2, Fuel, Gauge, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import { SERVICES } from "@/lib/data";

export const metadata = {
  title: "Services | Namma Trails Tours & Travels",
  description:
    "Tour packages, car rental with driver, airport transfers and corporate travel from Namma Trails Tours & Travels, Bengaluru.",
};

const FLEET = [
  { name: "Sedan", eg: "Swift Dzire, Etios", seats: "4", luggage: "2 bags", rate: "₹25/km" },
  { name: "SUV", eg: "Ertiga, XL6", seats: "6", luggage: "3 bags", rate: "₹28/km" },
  { name: "Premium SUV", eg: "Innova Crysta", seats: "6–7", luggage: "4 bags", rate: "₹32/km" },
  { name: "Tempo Traveller", eg: "12 / 17 seater", seats: "12–17", luggage: "Group", rate: "₹36/km" },
];

export default function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-10 sm:px-8 sm:pt-16">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-forest">
            Services &amp; Fleet
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
            Every way we get Bengaluru moving.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
            From a single airport drop to a fourteen-day South India circuit —
            pick a service below, or submit an enquiry and we&apos;ll put together
            an itinerary tailored to your group.
          </p>
        </Reveal>
      </section>

      {/* Services grid with Real Photography */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <Reveal
          stagger={0.08}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((s) => (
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
                  <Link href="/contact" className="text-xs font-semibold text-forest inline-flex items-center gap-1 hover:underline">
                    Enquire Now <ArrowUpRight size={12} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Fleet / car with driver in modern light theme */}
      <section className="bg-slate-900 py-20 text-white border-y border-slate-800">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-marigold">
                Car With Driver Fleet
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
                Pick the vehicle, we bring the driver.
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                Per-kilometre rates below are indicative for outstation trips and include driver night allowance; local city packages and multi-day tours are quoted as flat fares with zero surprises.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-marigold px-6 py-3 text-xs font-semibold text-slate-950 hover:bg-white transition-colors"
            >
              Get a Fare Estimate
              <ArrowUpRight size={16} />
            </Link>
          </Reveal>

          <Reveal
            stagger={0.08}
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {FLEET.map((f) => (
              <div
                key={f.name}
                className="rounded-3xl border border-slate-800 bg-slate-800/60 p-6 backdrop-blur-xs"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-700 text-marigold font-bold">
                  <Car size={20} />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-white">{f.name}</h3>
                <p className="mt-1 text-xs text-slate-400 font-mono">{f.eg}</p>

                <dl className="mt-5 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between text-slate-300">
                    <dt className="flex items-center gap-1.5"><Users2 size={14} /> Capacity</dt>
                    <dd className="font-semibold">{f.seats} seats</dd>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <dt className="flex items-center gap-1.5"><Gauge size={14} /> Luggage</dt>
                    <dd className="font-semibold">{f.luggage}</dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-700 pt-2.5 font-mono text-marigold">
                    <dt className="flex items-center gap-1 text-slate-300"><Fuel size={14} /> Outstation Rate</dt>
                    <dd className="font-bold text-sm">{f.rate}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-4xl px-5 py-20 sm:px-8">
        <Reveal className="max-w-xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-forest">
            How Booking Works
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
            Simple steps to get on the road.
          </h2>
        </Reveal>

        <div className="mt-12 space-y-4">
          {[
            {
              step: "01",
              title: "Tell us dates and destination",
              desc: "Fill out the contact form with your travel dates, group size, and destination preference.",
            },
            {
              step: "02",
              title: "We send an itemized quote",
              desc: "A single transparent flat-rate quote covering car, driver, tolls, and stays where applicable — usually within a few hours.",
            },
            {
              step: "03",
              title: "Confirm and receive your e-ticket",
              desc: "Your confirmed itinerary with driver details, vehicle registration, and pickup time lands directly in your email.",
            },
          ].map((s) => (
            <Reveal key={s.step}>
              <div className="flex gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <div className="w-12 shrink-0 font-mono text-lg font-bold text-marigold">{s.step}</div>
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{s.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
