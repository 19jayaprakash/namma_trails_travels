import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3, Users, CheckCircle2, XCircle, ArrowUpRight, ShieldCheck, MapPin, Calendar } from "lucide-react";
import Reveal from "@/components/Reveal";
import TicketCard from "@/components/TicketCard";
import ContactForm from "@/components/ContactForm";
import { PACKAGES } from "@/lib/data";

export async function generateStaticParams() {
  return PACKAGES.map((pkg) => ({
    slug: pkg.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pkg = PACKAGES.find((p) => p.slug === slug);
  if (!pkg) return { title: "Package Not Found | Namma Trails" };
  return {
    title: `${pkg.destination} Tour Package | Namma Trails`,
    description: pkg.tagline,
  };
}

export default async function PackageDetailPage({ params }) {
  const { slug } = await params;
  const pkg = PACKAGES.find((p) => p.slug === slug);

  if (!pkg) {
    notFound();
  }

  const related = PACKAGES.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      {/* Top Bar Navigation */}
      <div className="border-b border-slate-200 bg-white py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 text-xs font-semibold text-ink-soft hover:text-forest transition-colors"
          >
            <ArrowLeft size={14} />
            Back to All Packages
          </Link>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600">
            Route: {pkg.from} → {pkg.to}
          </span>
        </div>
      </div>

      {/* Package Hero Section */}
      <section className="mx-auto max-w-7xl px-5 pt-8 pb-12 sm:px-8 sm:pt-12">
        <div className="grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-emerald-100 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wide text-forest">
                  {pkg.duration}
                </span>
                <span className="rounded-full bg-amber-100 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wide text-amber-800">
                  {pkg.groupSize}
                </span>
                <span className="rounded-full bg-slate-100 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wide text-slate-700">
                  Private Driver Included
                </span>
              </div>

              <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
                {pkg.destination}
              </h1>

              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                {pkg.tagline}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {pkg.description}
              </p>

              {/* Highlights */}
              <div className="mt-6 border-t border-slate-200 pt-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-forest">
                  Package Highlights
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {pkg.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-marigold" />
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              {/* Pricing Callout */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-soft">
                    Starting fare per person
                  </p>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-3xl font-bold text-clay">₹{pkg.price}</span>
                    <span className="text-xs text-ink-soft">/ traveler (all-inclusive)</span>
                  </div>
                </div>

                <a
                  href="#book-form"
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white shadow-md shadow-forest/20 transition-all hover:bg-forest-deep"
                >
                  Book This Trip
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Hero Image Card */}
          <div className="lg:col-span-5">
            <Reveal className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-md">
              <div className="relative h-80 sm:h-96 w-full overflow-hidden rounded-2xl">
                <img
                  src={pkg.image}
                  alt={pkg.destination}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-2 font-mono text-xs text-amber-300 font-semibold">
                    <MapPin size={14} />
                    <span>Fixed Departure &amp; Custom Dates Available</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Itinerary & Details Section */}
      <section className="bg-slate-100/70 border-y border-slate-200 py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Column: Itinerary */}
            <div className="lg:col-span-7">
              <Reveal>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-forest">
                  Day-by-Day Route
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-ink">
                  Detailed Itinerary
                </h2>
                <p className="mt-2 text-sm text-ink-soft">
                  Designed for relaxation with zero rushed stops. Dates and pace can be customized for your group.
                </p>

                <div className="mt-8 space-y-6">
                  {pkg.itinerary?.map((item, idx) => (
                    <div
                      key={item.day}
                      className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-16 items-center justify-center rounded-lg bg-emerald-100 font-mono text-xs font-bold text-forest">
                          {item.day}
                        </span>
                        <h3 className="font-display text-lg font-bold text-ink">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                        {item.details}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* Inclusions & Exclusions */}
              <div className="mt-12 grid gap-6 sm:grid-cols-2">
                <Reveal className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6">
                  <h3 className="font-display text-lg font-bold text-forest flex items-center gap-2">
                    <CheckCircle2 size={18} />
                    What&apos;s Included
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-xs font-medium text-slate-700">
                    {pkg.inclusions?.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6">
                  <h3 className="font-display text-lg font-bold text-amber-900 flex items-center gap-2">
                    <XCircle size={18} />
                    What&apos;s Excluded
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-xs font-medium text-slate-700">
                    {pkg.exclusions?.map((exc) => (
                      <li key={exc} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>

            {/* Right Column: Instant Booking Enquiry Form */}
            <div id="book-form" className="lg:col-span-5">
              <div className="sticky top-24">
                <Reveal className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md">
                  <div className="border-b border-slate-100 pb-4">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-forest">
                      Instant Booking Desk
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-ink">
                      Reserve {pkg.destination}
                    </h3>
                    <p className="mt-1 text-xs text-ink-soft">
                      No upfront payment required. Get a verified quote within 2 hours.
                    </p>
                  </div>
                  <div className="mt-4">
                    <ContactForm />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Packages Carousel / Grid */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal className="flex items-end justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-forest">
              More Destinations
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink">
              Similar Weekend Getaways
            </h2>
          </div>
          <Link
            href="/packages"
            className="text-xs font-semibold text-forest hover:text-forest-deep flex items-center gap-1"
          >
            All Packages <ArrowUpRight size={14} />
          </Link>
        </Reveal>

        <Reveal stagger={0.1} className="mt-8 grid gap-6 lg:grid-cols-2">
          {related.map((r) => (
            <TicketCard key={r.slug} pkg={r} />
          ))}
        </Reveal>
      </section>
    </>
  );
}
