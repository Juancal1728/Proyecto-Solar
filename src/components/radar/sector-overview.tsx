import Image from "next/image";
import { actors, marketSegments } from "@/data/radar.data";
import { FeatureCard } from "@/components/ui/feature-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function SectorOverview() {
  return (
    <section className="shell section chapter" id="panorama" tabIndex={-1}>
      <SectionHeading chapterId="panorama" label="Panorama del sector" title="Dos mercados, distintas decisiones">
        Los parques solares abastecen al sistema eléctrico. La autogeneración cubre parte del consumo propio y la generación distribuida abastece la red cerca de donde se usa la electricidad.
      </SectionHeading>
      <div className="grid gap-5 md:grid-cols-[1.1fr_1fr]">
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
        {actors.map(({ name, examples, compete, decide }) => (
          <article key={name} className="actor-card">
            <h4>{name}</h4>
            <p className="actor-examples">{examples}</p>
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
