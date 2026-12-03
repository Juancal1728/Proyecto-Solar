"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type Ring = { pct: number; color: string };

export function RadialRings({ rings, label, children, stroke = 15, gap = 3 }: { rings: Ring[]; label: string; children?: ReactNode; stroke?: number; gap?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setShown(true); return; }
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const outer = 100 - stroke / 2 - 2;
  return (
    <div className="rings" ref={ref}>
      <svg viewBox="0 0 200 200" role="img" aria-label={label}>
        {rings.map(({ pct, color }, i) => {
          const r = outer - i * (stroke + gap);
          const v = Math.max(1.5, Math.min(100, pct));
          return (
            <g key={i} transform="rotate(-90 100 100)">
              <circle cx="100" cy="100" r={r} pathLength={100} fill="none" stroke={color} strokeOpacity=".16" strokeWidth={stroke} />
              <circle className="ring-arc" cx="100" cy="100" r={r} pathLength={100} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={`${shown ? v : 0} 100`} opacity={shown ? 1 : 0} style={{ transitionDelay: `${i * 140}ms` }} />
            </g>
          );
        })}
      </svg>
      <div className="rings-center">{children}</div>
    </div>
  );
}
