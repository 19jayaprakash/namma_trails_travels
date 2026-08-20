import Link from "next/link";
import { ArrowUpRight, Clock3, Users, MapPin } from "lucide-react";

export default function TicketCard({ pkg }) {
  const { slug, from, to, destination, tagline, duration, groupSize, price, image, highlights } = pkg;

  return (
    <div className="ticket-notch card-hover flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs transition-all duration-300 sm:flex-row">
      {/* Travel Image Banner */}
      <div className="relative h-52 w-full shrink-0 sm:h-auto sm:w-[42%] overflow-hidden">
        <img
          src={image || "/images/coorg.jpg"}
          alt={destination}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[11px] font-bold text-forest shadow-xs backdrop-blur-xs">
          {duration}
        </span>
        <div className="absolute bottom-3 left-4 right-4 flex items-center gap-1 font-mono text-[11px] font-semibold text-amber-300">
          <MapPin size={12} />
          <span>{from} → {to}</span>
        </div>
      </div>

      <div className="hidden w-0 border-l-0 sm:block">
        <div className="dashed-v h-full opacity-60" />
      </div>

      {/* Ticket Details Body */}
      <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
        <div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-xs text-ink-soft">
              <span className="font-bold text-ink">{from}</span>
              <span className="relative w-8">
                <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-slate-300" />
                <span className="route-dot absolute right-0 top-1/2 -translate-y-1/2" />
              </span>
              <span className="font-bold text-forest">{to}</span>
            </div>
            <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-forest">
              Boarding Pass
            </span>
          </div>

          <h3 className="mt-3 font-display text-2xl font-bold text-ink hover:text-forest transition-colors">
            <Link href={`/packages/${slug}`}>{destination}</Link>
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{tagline}</p>

          <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-slate-600">
            {highlights?.map((h) => (
              <li key={h} className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-marigold" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-end justify-between border-t border-dashed border-slate-200 pt-4">
          <div className="flex gap-4">
            <div className="flex items-center gap-1 text-xs font-medium text-slate-600">
              <Clock3 size={13} className="text-forest" />
              {duration}
            </div>
            <div className="flex items-center gap-1 text-xs font-medium text-slate-600">
              <Users size={13} className="text-forest" />
              {groupSize}
            </div>
          </div>
          <div className="text-right">
            <p className="font-mono text-[10px] uppercase tracking-wide text-slate-400 font-semibold">
              from
            </p>
            <p className="font-display text-xl font-bold text-clay">₹{price}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Link
            href={`/packages/${slug}`}
            className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-forest px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-forest-deep"
          >
            View Itinerary
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:border-slate-300 transition-colors"
          >
            Book Trip
          </Link>
        </div>
      </div>
    </div>
  );
}
