"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { Plane } from "lucide-react";

export default function RoutePath({ labelStart = "BLR", labelEnd = "Your next trip" }) {
  const pathRef = useRef(null);
  const planeRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const path = pathRef.current;
    const plane = planeRef.current;
    if (!path || !plane) return;

    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top 80%",
          end: "bottom 60%",
          scrub: 1,
        },
      });

      tl.to(path, { strokeDashoffset: 0, ease: "none" }, 0);

      tl.to(
        plane,
        {
          ease: "none",
          onUpdate: function () {
            const p = length * this.progress();
            const point = path.getPointAtLength(p);
            const point2 = path.getPointAtLength(Math.min(p + 1, length));
            const angle = (Math.atan2(point2.y - point.y, point2.x - point.x) * 180) / Math.PI;
            gsap.set(plane, { x: point.x, y: point.y, rotate: angle });
          },
        },
        0
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="mx-auto max-w-3xl px-6">
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-ink-soft">
        <span>{labelStart}</span>
        <span>{labelEnd}</span>
      </div>
      <svg viewBox="0 0 600 60" className="mt-3 w-full overflow-visible">
        <path
          d="M10 40 Q 150 -10 300 30 T 590 25"
          fill="none"
          stroke="#d7ddce"
          strokeWidth="2"
        />
        <path
          ref={pathRef}
          d="M10 40 Q 150 -10 300 30 T 590 25"
          fill="none"
          stroke="#efa93b"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <g ref={planeRef}>
          <foreignObject x="-10" y="-10" width="20" height="20">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-forest text-cloud">
              <Plane size={12} />
            </div>
          </foreignObject>
        </g>
      </svg>
    </div>
  );
}
