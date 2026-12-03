import Image from "next/image";
import { institutions, marketSegments } from "@/data/radar.data";
import { FeatureCard } from "@/components/ui/feature-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SourceLink } from "@/components/ui/source-link";

export function SectorOverview() {
  return (
    <section className="shell section chapter" id="panorama" tabIndex={-1}>
      <SectionHeading label="Panorama del sector" title="Dos mercados, distintas decisiones">
        Los parques solares abastecen al sistema eléctrico. La autogeneración cubre parte del consumo propio y la generación distribuida abastece la red cerca de donde se usa la electricidad.
      </SectionHeading>
      <div className="grid gap-5 md:grid-cols-[1.1fr_1fr]">
        {marketSegments.map(({ title, image, imageAlt, body, references }) => (
          <FeatureCard key={title} title={title} media={
            <div className="photo">
              <Image src={image} alt={imageAlt} fill sizes="(max-width: 768px) 95vw, 620px" />
            </div>
          }>
            <p>{body}</p>
            <div className="source-list">
              {references.map(({ href, name }) => <SourceLink key={name} href={href}>{name}</SourceLink>)}
            </div>
          </FeatureCard>
        ))}
      </div>
      <dl className="actor-row">
        {institutions.map(({ name, role }) => <div key={name}><dt>{name}</dt><dd>{role}</dd></div>)}
      </dl>
    </section>
  );
}
