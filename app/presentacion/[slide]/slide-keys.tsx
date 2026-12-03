"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function SlideKeys({ number, total }: { number: number; total: number }) {
  const router = useRouter();

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.target instanceof HTMLElement && event.target.closest("input, textarea, select, [contenteditable]")) return;

      const step = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
      const next = number + step;
      if (step && next >= 1 && next <= total) {
        event.preventDefault();
        router.push(`/presentacion/${next}`);
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [number, router, total]);

  return null;
}
