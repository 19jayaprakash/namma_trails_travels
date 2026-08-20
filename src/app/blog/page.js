import Link from "next/link";
import { ArrowUpRight, Calendar, Clock, User } from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Travel Guides & Blog | Namma Trails Tours & Travels",
  description:
    "Discover Western Ghats travel tips, weekend getaway itineraries, and road trip guides from Bengaluru.",
};

export const BLOG_POSTS = [
  {
    slug: "top-5-weekend-getaways-bengaluru",
    title: "Top 5 Weekend Hill Escapes Within 6 Hours of Bengaluru",
    excerpt: "From misty coffee estates in Coorg to Nilgiri toy train rides in Ooty, here are the best road trip getaways for your next weekend.",
    category: "Travel Guides",
    readTime: "5 min read",
    date: "Feb 12, 2026",
    author: "Namma Trails Desk",
    image: "/images/coorg.jpg"
  },
  {
    slug: "monsoon-driving-guide-western-ghats",
    title: "Monsoon Driving Guide: Navigating Ghat Roads Safely",
    excerpt: "Essential driving tips, vehicle checks, and scenic stops when heading through Chikmagalur and Wayanad mountain passes.",
    category: "Road Trip Tips",
    readTime: "7 min read",
    date: "Jan 28, 2026",
    author: "Senior Fleet Captain",
    image: "/images/chikmagalur.jpg"
  },
  {
    slug: "hampi-3-day-itinerary-guide",
    title: "How to Spend 3 Unforgettable Days in Hampi",
    excerpt: "Explore ancient 14th-century boulder ruins, Virupaksha temple, coracle river rides, and serene sunsets at Hemakuta Hill.",
    category: "Heritage Itineraries",
    readTime: "6 min read",
    date: "Jan 15, 2026",
    author: "Heritage Guide Team",
    image: "/images/hampi.jpg"
  }
];

export default function BlogPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-10 sm:px-8 sm:pt-16">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-forest">
            Travel Journal &amp; Guides
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
            Notes from South India roads.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
            Practical road trip advice, weekend itineraries, and hidden viewpoints curated by our Bengaluru travel desk.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <Reveal stagger={0.08} className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg"
            >
              <div>
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[11px] font-bold text-forest shadow-xs backdrop-blur-xs">
                    {post.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 font-mono text-xs text-ink-soft">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {post.date}
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-xl font-bold leading-snug text-ink group-hover:text-forest transition-colors">
                    {post.title}
                  </h2>

                  <p className="mt-2.5 text-xs leading-relaxed text-ink-soft">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-slate-100 mt-4">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center justify-between w-full pt-4 text-xs font-semibold text-forest group-hover:text-forest-deep"
                >
                  Read Full Guide
                  <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </Reveal>
      </section>
    </>
  );
}
