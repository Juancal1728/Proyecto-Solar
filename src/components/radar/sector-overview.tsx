import Image from "next/image";
import { actors, marketSegments } from "@/data/radar.data";
import { FeatureCard } from "@/components/ui/feature-card";
import { SectionHeading } from "@/components/ui/section-heading";

function ActorIcon({ kind }: { kind: string }) {
  const paths: Record<string, string> = {
    bolt: "M13 2 4 14h6l-1 8 9-12h-6z",
    tool: "M14.7 6.3a4 4 0 0 0-5.4 5.1L3 17.7 6.3 21l6.3-6.3a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.4-.6-.6-2.4z",
    home: "M3 11 12 3l9 8v10h-6v-6H9v6H3z",
    scale: "M12 3v18M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0zM8 21h8",
  };
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d={paths[kind] ?? paths.bolt} /></svg>;
}

export function SectorOverview() {
  return (
    <section className="shell section chapter" id="panorama" tabIndex={-1}>
      <SectionHeading chapterId="panorama" label="Panorama del sector" title="Dos mercados, distintas decisiones">
        Los parques solares abastecen al sistema eléctrico. La autogeneración cubre parte del consumo propio y la generación distribuida abastece la red cerca de donde se usa la electricidad.
      </SectionHeading>
      <div className="grid gap-5 md:grid-cols-2">
        {marketSegments.map(({ title, image, imageAlt, body }) => (
          <FeatureCard key={title} title={title} media={
            <div className="photo">
              <Image src={image} alt={imageAlt} fill sizes="(max-width: 768px) 95vw, 620px" />
            </div>
          }>
            <p>{body}</p>
          </FeatureCard>
        ))}
      </div>
      <h3 className="actors-heading">Quién participa y qué decide</h3>
      <div className="actor-grid">
        {actors.map(({ name, icon, entities, compete, decide }) => (
          <article key={name} className="actor-card">
            <div className="actor-logos">
              <span className="actor-icon" aria-hidden="true"><ActorIcon kind={icon} /></span>
              <ul>
                {entities.map((e) => (
                  <li key={e.name}>
                    {"domain" in e && e.domain ? <span className="logo-badge" aria-hidden="true">{e.name.slice(0, 2)}</span> : null}
                    {e.name}
                  </li>
                ))}
              </ul>
            </div>
            <h4>{name}</h4>
            <dl>
              <div><dt>Compiten por</dt><dd>{compete}</dd></div>
              <div><dt>Deciden</dt><dd>{decide}</dd></div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
