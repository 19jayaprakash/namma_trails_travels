import { Star } from "lucide-react";
import Reveal from "@/components/Reveal";
import { TESTIMONIALS, STATS } from "@/lib/data";

export const metadata = {
  title: "Testimonials | Namma Trails Tours & Travels",
  description:
    "What Bengaluru travellers say about their trips with Namma Trails Tours & Travels.",
};

export default function TestimonialsPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-10 sm:px-8 sm:pt-16">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-forest">
            Traveller Reviews
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
            Postcards from the passenger seat.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
            Real feedback from travellers who booked a tour package, a car with driver, or corporate fleet trip over the last two years.
          </p>
        </Reveal>
      </section>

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

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal
          stagger={0.08}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="card-hover flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs"
            >
              <div>
                <div className="flex gap-1 text-marigold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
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
                  <span className="block text-xs text-ink-soft">{t.location}</span>
                  <span className="block font-mono text-[11px] font-bold text-forest mt-0.5">{t.trip}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </section>
    </>
  );
}
