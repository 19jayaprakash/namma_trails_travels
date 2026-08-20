import Link from "next/link";
import Reveal from "@/components/Reveal";
import TicketCard from "@/components/TicketCard";
import { PACKAGES } from "@/lib/data";

export const metadata = {
  title: "Tour Packages | Namma Trails Tours & Travels",
  description:
    "Fixed-departure and customisable tour packages from Bengaluru to Coorg, Ooty, Chikmagalur, Hampi, Wayanad and Goa.",
};

export default function PackagesPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-10 sm:px-8 sm:pt-16">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-forest">
            Tour Packages &amp; Circuit Routes
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
            Six routes out of Bengaluru, boarding-pass ready.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
            Every package below includes the car, driver, toll taxes, and the stays or entry fees listed on the itinerary. Dates are completely flexible — pick your weekend and we&apos;ll confirm your fare.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <Reveal stagger={0.1} className="grid gap-6 lg:grid-cols-2">
          {PACKAGES.map((pkg) => (
            <TicketCard key={pkg.destination} pkg={pkg} />
          ))}
        </Reveal>

        <Reveal className="mt-14 rounded-3xl border border-dashed border-slate-300 bg-emerald-50/60 p-8 text-center sm:p-12 shadow-xs">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-forest">
            Don&apos;t See Your Destination?
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
            We build custom South India itineraries too.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-xs leading-relaxed text-ink-soft">
            Tell us your preferred destinations, duration, and group size — we&apos;ll design a custom circuit route and send an itemized flat-rate quote within a few hours.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-xs font-semibold text-white shadow-md shadow-forest/20 hover:bg-forest-deep transition-all"
          >
            Request a Custom Itinerary
          </Link>
        </Reveal>
      </section>
    </>
  );
}
