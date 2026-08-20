import Link from "next/link";
import { Compass, MapPin, Mail, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-100">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-marigold text-slate-950 font-bold shadow-xs">
                <Compass size={20} strokeWidth={2.2} />
              </span>
              <span className="font-display text-xl font-bold text-white">Namma Trails</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-300">
              Bengaluru&apos;s own tours &amp; travels desk — hill escapes, heritage
              trails and dependable cars with driver, planned like a proper
              itinerary, not a guess.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 font-mono text-xs font-semibold text-slate-300 transition-colors hover:border-marigold hover:text-marigold"
              >
                IG
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 font-mono text-xs font-semibold text-slate-300 transition-colors hover:border-marigold hover:text-marigold"
              >
                FB
              </a>
            </div>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-marigold">
              Explore Routes
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li><Link href="/packages" className="transition-colors hover:text-white">Tour Packages</Link></li>
              <li><Link href="/services" className="transition-colors hover:text-white">Car Rental with Driver</Link></li>
              <li><Link href="/gallery" className="transition-colors hover:text-white">Travel Photo Gallery</Link></li>
              <li><Link href="/blog" className="transition-colors hover:text-white">Travel Guides &amp; Blog</Link></li>
              <li><Link href="/faq" className="transition-colors hover:text-white">Frequently Asked Questions</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-marigold">
              Company
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li><Link href="/about" className="transition-colors hover:text-white">About Namma Trails</Link></li>
              <li><Link href="/testimonials" className="transition-colors hover:text-white">Traveller Reviews</Link></li>
              <li><Link href="/contact" className="transition-colors hover:text-white">Send Travel Enquiry</Link></li>
              <li><Link href="/packages/coorg-coffee-country" className="transition-colors hover:text-white">Coorg Package</Link></li>
              <li><Link href="/packages/ooty-coonoor-hills" className="transition-colors hover:text-white">Ooty Package</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-marigold">
              Reach Us
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-marigold" />
                <span>100 Ft Road, Indiranagar, Bengaluru 560038</span>
              </li>
              <li className="flex gap-2.5">
                <Mail size={16} className="mt-0.5 shrink-0 text-marigold" />
                <span>hello@nammatrails.in</span>
              </li>
            </ul>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-500"
              >
                Online Desk Enquiry
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Namma Trails Tours &amp; Travels. All rights reserved.</p>
          <p className="font-mono">KA-TOURISM/REG/2014 · Bengaluru, Karnataka</p>
        </div>
      </div>
    </footer>
  );
}
