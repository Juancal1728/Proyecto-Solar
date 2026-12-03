import type { ReactNode } from "react";

export function FeatureCard({ title, children, media }: { title: string; children: ReactNode; media?: ReactNode }) {
  return (
    <article className="feature-card">
      {media}
      <div className="feature-card-content">
        <h3>{title}</h3>
        {children}
      </div>
    </article>
  );
}
