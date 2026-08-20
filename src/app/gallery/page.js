"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, X, Camera, Compass } from "lucide-react";
import Reveal from "@/components/Reveal";

const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Coorg Coffee Estate & Valleys",
    category: "Hills",
    location: "Coorg, Karnataka",
    image: "/images/coorg.jpg",
    desc: "Misty morning fog rolling over coffee bushes and spice plantations in Madikeri.",
    slug: "coorg-coffee-country"
  },
  {
    id: 2,
    title: "Nilgiri Mountain Heritage Toy Train",
    category: "Hills",
    location: "Ooty & Coonoor, Tamil Nadu",
    image: "/images/ooty.jpg",
    desc: "Historic UNESCO steam train winding through tea estates and mountain bridges.",
    slug: "ooty-coonoor-hills"
  },
  {
    id: 3,
    title: "Mullayanagiri Sunrise Peak",
    category: "Hills",
    location: "Chikmagalur, Karnataka",
    image: "/images/chikmagalur.jpg",
    desc: "The highest peak in Karnataka emerging above a sea of early morning clouds.",
    slug: "chikmagalur-trails"
  },
  {
    id: 4,
    title: "Stone Chariot & Ancient Boulder Ruins",
    category: "Heritage",
    location: "Hampi, Karnataka",
    image: "/images/hampi.jpg",
    desc: "Golden hour sunset illuminates 14th-century Vijayanagara architectural wonder.",
    slug: "hampi-heritage-trail"
  },
  {
    id: 5,
    title: "Wayanad Rainforest & Waterfalls",
    category: "Wilderness",
    location: "Wayanad, Kerala",
    image: "/images/wayanad.jpg",
    desc: "Cascading forest streams and verdant tree canopies across the Kerala border.",
    slug: "wayanad-wilderness"
  },
  {
    id: 6,
    title: "Goan Sunset & Ocean Waves",
    category: "Beaches",
    location: "North Goa Coast",
    image: "/images/goa.jpg",
    desc: "Golden sands, coconut palm trees, and warm Arabian Sea waves at dusk.",
    slug: "goa-beach-escape"
  },
  {
    id: 7,
    title: "Bengaluru City & Garden Loops",
    category: "City",
    location: "Bengaluru, Karnataka",
    image: "/images/bengaluru.jpg",
    desc: "Lush green city vistas, Lalbagh glasshouse runs, and palace sightseeing.",
    slug: "coorg-coffee-country"
  },
  {
    id: 8,
    title: "Verified Outstation SUV Fleet",
    category: "Fleet",
    location: "South India Highways",
    image: "/images/fleet.jpg",
    desc: "Punctual, sanitized Innova Crysta and SUVs ready for multi-day road trips.",
    slug: "coorg-coffee-country"
  },
  {
    id: 9,
    title: "Ghat Road Scenic Vista",
    category: "Hills",
    location: "Western Ghats Corridor",
    image: "/images/hero.jpg",
    desc: "Scenic highway bends connecting Bengaluru to Western Ghat hill stations.",
    slug: "chikmagalur-trails"
  }
];

const CATEGORIES = ["All", "Hills", "Heritage", "Beaches", "Wilderness", "City", "Fleet"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filtered = activeCategory === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-10 sm:px-8 sm:pt-16">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-forest">
            Travel Photo Gallery
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
            Postcards from South India routes.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
            Real snapshots captured along our tour packages across Karnataka, Kerala, Tamil Nadu, and Goa.
          </p>
        </Reveal>

        {/* Category Filters */}
        <Reveal className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                activeCategory === cat
                  ? "bg-forest text-white shadow-xs"
                  : "bg-white border border-slate-200 text-slate-700 hover:border-forest/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </Reveal>
      </section>

      {/* Gallery Grid */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <Reveal stagger={0.06} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group cursor-pointer overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[11px] font-bold text-forest shadow-xs backdrop-blur-xs">
                  {item.category}
                </span>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-1.5 font-mono text-xs text-amber-300">
                    <MapPin size={12} />
                    <span>{item.location}</span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs text-ink-soft line-clamp-2 leading-relaxed">
                  {item.desc}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest">
                    View Photo Details
                  </span>
                  <ArrowUpRight size={14} className="text-forest transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Image Modal Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md">
          <div className="relative max-w-3xl w-full overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 text-white shadow-2xl">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-slate-800/80 text-white hover:bg-slate-700"
            >
              <X size={20} />
            </button>

            <div className="relative h-80 sm:h-96 w-full">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-amber-400">
                <MapPin size={14} />
                <span>{selectedImage.location}</span>
                <span>·</span>
                <span>{selectedImage.category}</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold">
                {selectedImage.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {selectedImage.desc}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
                <Link
                  href={`/packages/${selectedImage.slug}`}
                  onClick={() => setSelectedImage(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors"
                >
                  Explore Package Itinerary
                  <ArrowUpRight size={14} />
                </Link>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="text-xs font-medium text-slate-400 hover:text-white"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
