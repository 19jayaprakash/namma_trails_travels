"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const TRIP_TYPES = ["Tour package", "Car with driver", "Airport transfer", "Corporate travel", "Custom Itinerary"];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [tripType, setTripType] = useState(TRIP_TYPES[0]);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white px-8 py-16 text-center shadow-xs">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-forest">
          <CheckCircle2 size={32} />
        </span>
        <h3 className="mt-5 font-display text-2xl font-bold text-ink">Enquiry Received!</h3>
        <p className="mt-2 max-w-sm text-sm text-ink-soft leading-relaxed">
          Thank you — your travel request has been logged with our Bengaluru desk. Expect an itemized quote and itinerary breakdown sent directly to your email.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full bg-slate-100 px-6 py-2.5 text-xs font-semibold text-forest hover:bg-slate-200 transition-colors"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="font-mono text-xs font-semibold uppercase tracking-wide text-ink-soft">
            Full Name *
          </span>
          <input
            required
            type="text"
            placeholder="Ananya Rao"
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-slate-400 focus:border-forest focus:bg-white"
          />
        </label>
        <label className="block">
          <span className="font-mono text-xs font-semibold uppercase tracking-wide text-ink-soft">
            Contact Number *
          </span>
          <input
            required
            type="tel"
            placeholder="Enter mobile number"
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-slate-400 focus:border-forest focus:bg-white"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-wide text-ink-soft">
            Email Address *
          </span>
          <input
            required
            type="email"
            placeholder="you@example.com"
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-slate-400 focus:border-forest focus:bg-white"
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-wide text-ink-soft">
            Select Service Type
          </span>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {TRIP_TYPES.map((type) => (
              <button
                type="button"
                key={type}
                onClick={() => setTripType(type)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                  tripType === type
                    ? "border-forest bg-forest text-white shadow-xs"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </label>

        <label className="block">
          <span className="font-mono text-xs font-semibold uppercase tracking-wide text-ink-soft">
            Travel Dates
          </span>
          <input
            type="text"
            placeholder="e.g. 14–17 Nov"
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-slate-400 focus:border-forest focus:bg-white"
          />
        </label>
        <label className="block">
          <span className="font-mono text-xs font-semibold uppercase tracking-wide text-ink-soft">
            Group Size
          </span>
          <input
            type="text"
            placeholder="e.g. 4 adults, 1 child"
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-slate-400 focus:border-forest focus:bg-white"
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-wide text-ink-soft">
            Trip Preferences / Questions
          </span>
          <textarea
            rows={4}
            placeholder="Destination details, vehicle type preference (SUV/Sedan), pickup address..."
            className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-slate-400 focus:border-forest focus:bg-white"
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-forest/20 transition-all hover:bg-forest-deep sm:w-auto"
      >
        Submit Enquiry
        <ArrowUpRight size={16} />
      </button>
    </form>
  );
}
