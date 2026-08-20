import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User, ArrowUpRight, Share2, Compass } from "lucide-react";
import Reveal from "@/components/Reveal";
import { BLOG_POSTS } from "../page";

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found | Namma Trails" };
  return {
    title: `${post.title} | Namma Trails Journal`,
    description: post.excerpt,
  };
}

const ARTICLES_CONTENT = {
  "top-5-weekend-getaways-bengaluru": {
    intro: "Living in Bengaluru means being surrounded by some of South India's most scenic Western Ghat mountain ranges. Whether you want to escape the tech hub rush for a misty coffee estate or board a historic steam train in the Nilgiris, here are five trips that fit perfectly into a 2 to 4-day weekend.",
    sections: [
      {
        heading: "1. Coorg: The Coffee Capital (260 km from Bengaluru)",
        content: "Famous for its misty slopes, waterfalls like Abbey Falls, and lush spice plantations. A 3-day itinerary allows you to stay in an authentic heritage estate homestay and enjoy guided plantation walks."
      },
      {
        heading: "2. Ooty & Coonoor: Toy Train & Tea Gardens (275 km)",
        content: "Navigate scenic switchback ghat roads through Bandipur Tiger Reserve to Ooty. Don't miss riding the historic Nilgiri Mountain Toy Train down to Coonoor for panoramic tea garden views."
      },
      {
        heading: "3. Chikmagalur: Peak Treks & Waterfall Safaris (240 km)",
        content: "Climb Mullayanagiri peak early in the morning to stand above the clouds, followed by a jeep ride to Hebbe Waterfalls hidden deep in the reserve forest."
      },
      {
        heading: "4. Hampi: Ancient Stone Monoliths (340 km)",
        content: "Step back 600 years to the Vijayanagara Empire. Explore ancient temples, take a round coracle boat ride on the Tungabhadra River, and watch sunsets over granite boulder landscapes."
      },
      {
        heading: "5. Wayanad: Kerala Rainforest & Caves (280 km)",
        content: "Cross into Kerala for rainforest canopy walks, Neolithic cave petroglyphs at Edakkal Caves, and peaceful bamboo rafting on Kuruva Island."
      }
    ]
  },
  "monsoon-driving-guide-western-ghats": {
    intro: "The Western Ghats transform into an emerald wonderland during the monsoon season. However, driving through heavy fog, slick asphalt, and narrow mountain hairpins requires proper preparation.",
    sections: [
      {
        heading: "1. Vehicle Check Essentials",
        content: "Ensure your tyre tread depth is above 3mm, check brake pad wear, and replace windshield wiper blades before embarking on ghat roads."
      },
      {
        heading: "2. Navigating Mountain Fog",
        content: "Visibility around Charmadi and Bisle Ghat can drop under 10 meters. Keep fog lamps on, maintain low beam headlights, and avoid overtaking on blind curves."
      },
      {
        heading: "3. Verified Local Driver Option",
        content: "If you prefer to relax and enjoy the waterfall views without stress, booking a verified driver who knows the terrain makes all the difference."
      }
    ]
  },
  "hampi-3-day-itinerary-guide": {
    intro: "Hampi is a UNESCO World Heritage Site like no other. Spread across 4,100 hectares of granite boulders and banana groves, planning a 3-day itinerary ensures you cover both the sacred temple ruins and the relaxed riverside culture.",
    sections: [
      {
        heading: "Day 1: Sacred Center & Sunset",
        content: "Begin at Virupaksha Temple, marvel at the monolithic Sasivekalu Ganesha, and hike up Hemakuta Hill for an unmatched sunset over stone ruins."
      },
      {
        heading: "Day 2: Royal Enclosure & Vittala Temple",
        content: "Spend the morning at the Stone Chariot inside Vittala Temple. Visit Lotus Mahal and Elephant Stables before enjoying a coracle ride on the river."
      },
      {
        heading: "Day 3: Anegundi & Anjaneya Hill",
        content: "Cross the Tungabhadra river to explore ancient Anegundi village and climb 575 steps to Anjaneya Hill for a 360-degree panorama."
      }
    ]
  }
};

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const fullContent = ARTICLES_CONTENT[slug] || ARTICLES_CONTENT["top-5-weekend-getaways-bengaluru"];

  if (!post) {
    notFound();
  }

  return (
    <>
      <div className="border-b border-slate-200 bg-white py-4">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold text-ink-soft hover:text-forest transition-colors"
          >
            <ArrowLeft size={14} />
            Back to All Guides
          </Link>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-forest">
            {post.category}
          </span>
        </div>
      </div>

      <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-xs text-ink-soft">
            <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
            <span>·</span>
            <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
            <span>·</span>
            <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
          </div>

          <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
            {post.title}
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-ink-soft font-medium">
            {fullContent.intro}
          </p>
        </Reveal>

        <Reveal className="mt-8 overflow-hidden rounded-3xl border border-slate-200 shadow-md">
          <img
            src={post.image}
            alt={post.title}
            className="h-80 sm:h-96 w-full object-cover"
          />
        </Reveal>

        <div className="mt-12 space-y-10 border-t border-slate-200 pt-10 text-slate-800">
          {fullContent.sections.map((sec) => (
            <Reveal key={sec.heading} className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-ink">
                {sec.heading}
              </h2>
              <p className="text-base leading-relaxed text-ink-soft">
                {sec.content}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Article Callout Banner */}
        <Reveal className="mt-14 rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 text-center sm:p-10">
          <Compass size={32} className="mx-auto text-forest" />
          <h3 className="mt-3 font-display text-2xl font-bold text-ink">
            Ready to experience this itinerary live?
          </h3>
          <p className="mt-2 text-xs text-ink-soft max-w-md mx-auto">
            Book a dedicated car with driver or a complete hill package with Namma Trails today.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold text-white shadow-md shadow-forest/20 hover:bg-forest-deep"
            >
              Browse Tour Packages
              <ArrowUpRight size={14} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-xs font-semibold text-ink hover:border-forest"
            >
              Send Custom Enquiry
            </Link>
          </div>
        </Reveal>
      </article>
    </>
  );
}
