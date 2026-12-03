"use client";

import { useEffect, useRef, useState } from "react";

type Chapter = { id: string; label: string };

export function SectionNavigation({ chapters }: { chapters: readonly Chapter[] }) {
  const [active, setActive] = useState<string>("");
  const [expanded, setExpanded] = useState(false);
  const controls = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const links = [...chapters, { id: "fuentes", label: "Fuentes" }];

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section.chapter, #fuentes"));
    const header = controls.current?.closest("header");
    let frame = 0;

    function update() {
      frame = 0;
      const readingLine = Math.max((header?.getBoundingClientRect().bottom ?? 0) + 85, window.innerHeight * .27);
      let current = "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top > readingLine) break;
        current = section.id;
      }
      if (window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight) {
        current = sections.at(-1)?.id ?? current;
      }
      setActive(current);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, []);

  useEffect(() => {
    if (!expanded) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setExpanded(false);
      toggle.current?.focus();
    }

    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !controls.current?.contains(event.target)) setExpanded(false);
    }

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [expanded]);

  return (
    <div className="navigation-controls" ref={controls}>
      <nav className="site-nav" aria-label="Secciones del informe">
        {links.map(({ id, label }) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>
        ))}
      </nav>
      <button className="menu-toggle" type="button" ref={toggle} aria-expanded={expanded} aria-controls="section-menu" onClick={() => setExpanded(!expanded)}>
        {expanded ? "Cerrar" : "Secciones"}
        <span aria-hidden="true">{expanded ? "×" : "☰"}</span>
      </button>
      <nav id="section-menu" className="section-menu" aria-label="Secciones del informe en móvil" hidden={!expanded}>
        {links.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            onClick={() => {
              setExpanded(false);
              document.getElementById(id)?.focus({ preventScroll: true });
            }}
          >
            {label}<span aria-hidden="true">↘</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
