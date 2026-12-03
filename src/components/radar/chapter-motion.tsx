"use client";

import { useEffect } from "react";

export function ChapterMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("chapter-entered");
        observer.unobserve(entry.target);
      }
    }, { threshold: .15 });

    document.querySelectorAll(".chapter .section-heading").forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, []);

  return null;
}
