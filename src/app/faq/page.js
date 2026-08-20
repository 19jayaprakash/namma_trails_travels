"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, HelpCircle, ShieldCheck, CreditCard, Car, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const FAQS = [
  {
    category: "Booking & Pricing",
    q: "How do I get an exact price for my customized trip?",
    a: "Submit an online enquiry via our contact form or email us with your travel dates, group size, and destination. Our desk calculates a flat-rate quote within 2 hours covering car, driver, tolls, and stays."
  },
  {
    category: "Booking & Pricing",
    q: "Are toll fees, driver allowance, and parking included in the quote?",
    a: "Yes! Every quote issued by Namma Trails includes all toll taxes, interstate border permit fees, driver night allowance, and parking charges. What you are quoted is what you pay."
  },
  {
    category: "Booking & Pricing",
    q: "Can I modify my travel dates after booking?",
    a: "Yes, date adjustments can be made up to 48 hours prior to departure subject to vehicle and hotel availability without additional rebooking fees."
  },
  {
    category: "Drivers & Safety",
    q: "Are your drivers background-verified and experienced on ghat roads?",
    a: "All driver partners undergo background verification, criminal record checks, and periodic defensive driving training specifically tailored for Western Ghat mountain switchbacks."
  },
  {
    category: "Drivers & Safety",
    q: "What languages do your drivers speak?",
    a: "Our drivers are fluent in Kannada, English, and Hindi, and many speak Tamil and Telugu, making communication smooth throughout your journey."
  },
  {
    category: "Vehicles & Fleet",
    q: "What vehicle options are available for groups?",
    a: "We offer 4-seater Sedans (Swift Dzire/Etios), 6-7 seater SUVs (Ertiga/Innova Crysta), and 12-17 seater Tempo Travellers for larger family or corporate groups."
  },
  {
    category: "Vehicles & Fleet",
    q: "Are vehicles sanitized and checked before pickup?",
    a: "Every car undergoes a 15-point safety check (tyres, brakes, AC performance, oil levels) and thorough interior sanitization prior to every pickup."
  },
  {
    category: "Payments & Cancellation",
    q: "What is your cancellation policy?",
    a: "Cancellations made 72 hours prior to pickup receive a 100% refund. Cancellations between 24-72 hours receive a 75% refund."
  }
];

export default function FAQPage() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-10 sm:px-8 sm:pt-16">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-forest">
            Help &amp; Support
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
            Frequently Asked Questions.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
            Everything you need to know about booking tour packages, driver verification, vehicle fleet, and transparent pricing.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-24 sm:px-8">
        <Reveal className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all shadow-2xs"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <div className="flex items-center gap-3 pr-4">
                    <span className="font-mono text-xs font-bold text-forest uppercase bg-emerald-50 px-2.5 py-1 rounded-md">
                      {faq.category}
                    </span>
                    <h3 className="font-display text-lg font-bold text-ink">
                      {faq.q}
                    </h3>
                  </div>
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-transform duration-300 ${isOpen ? "rotate-180 bg-forest text-white" : ""}`}>
                    <ChevronDown size={18} />
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-6 pb-6 pt-4 text-sm leading-relaxed text-ink-soft bg-slate-50/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </Reveal>

        {/* CTA Card */}
        <Reveal className="mt-14 rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 text-center sm:p-12">
          <HelpCircle size={36} className="mx-auto text-forest" />
          <h2 className="mt-3 font-display text-2xl font-bold text-ink">
            Have a question not answered here?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-soft">
            Our Bengaluru travel desk is happy to help build your itinerary and clarify route details.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3 text-xs font-semibold text-white shadow-md shadow-forest/20 transition-all hover:bg-forest-deep"
          >
            Send Us an Enquiry
            <ArrowUpRight size={14} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
