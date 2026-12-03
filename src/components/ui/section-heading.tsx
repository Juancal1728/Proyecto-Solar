import type { ReactNode } from "react";

export function SectionHeading({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <header className="section-heading">
      <p className="section-label"><span aria-hidden="true" />{label}</p>
      <div>
        <h2>{title}</h2>
        <p>{children}</p>
      </div>
    </header>
  );
}
