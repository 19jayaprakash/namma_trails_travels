import { MapPin, Mail, Clock3, Compass, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact | Namma Trails Tours & Travels",
  description:
    "Get in touch with Namma Trails Tours & Travels, Bengaluru — send an online enquiry or email for tour packages and car rentals.",
};

const DETAILS = [
  { icon: MapPin, label: "Office Address", value: "100 Ft Road, Indiranagar, Bengaluru 560038" },
  { icon: Mail, label: "Email Support", value: "hello@nammatrails.in" },
  { icon: Clock3, label: "Desk Hours", value: "Mon–Sun, 7 AM – 10 PM IST" },
  { icon: Compass, label: "Coverage Area", value: "Karnataka, Kerala, Tamil Nadu, Goa & AP" },
];

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-10 sm:px-8 sm:pt-16">
      <Reveal className="max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-forest">
          Contact Desk
        </p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
          Let&apos;s get your trip on paper.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
          Submit your travel requirements below. Our desk will calculate the exact transparent fare and issue your customized itinerary directly to your email.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="space-y-6">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-sm group">
            <img
              src="/images/hero.jpg"
              alt="Namma Trails Travel Desk"
              className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="font-display text-lg font-bold">Bengaluru Booking Desk</p>
              <p className="text-xs text-slate-200">Indiranagar Headquarters · 12+ Years Operating</p>
            </div>
          </div>

          <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
            {DETAILS.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3.5 border-b border-slate-100 pb-3.5 last:border-b-0 last:pb-0">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-forest">
                  <Icon size={18} />
                </span>
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-ink-soft">
                    {label}
                  </p>
                  <p className="text-sm font-medium text-ink">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-emerald-200/80 bg-emerald-50/60 p-6">
            <div className="flex items-center gap-2 text-forest font-semibold text-sm">
              <CheckCircle2 size={18} />
              <span>Transparent Fare Guarantee</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ink-soft">
              Every quote includes driver allowance, toll taxes, parking fees, and vehicle insurance. Zero hidden add-ons on the day of travel.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
