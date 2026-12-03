"use client";

import { useEffect, useRef, useState } from "react";

export type TrendPoint = { label: string; value: number; text: string };

export function TrendColumns({ points, label }: { points: TrendPoint[]; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setShown(true); return; }
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const max = Math.max(...points.map((p) => p.value));
  return (
    <div className="cols" ref={ref} role="img" aria-label={label}>
      {points.map(({ label: l, value, text }, i) => {
        const last = i === points.length - 1;
        return (
          <div key={l} className="col" data-last={last}>
            <b>{text}</b>
            <div className="col-track">
              <i style={{ height: shown ? `${Math.max(6, (value / max) * 100)}%` : "0%", transitionDelay: `${i * 140}ms` }} />
            </div>
            <span>{l}</span>
          </div>
        );
      })}
    </div>
  );
}
