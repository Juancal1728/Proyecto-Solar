import Image from "next/image";
import { marketSegments } from "@/data/radar.data";
import { ActorExplorer } from "@/components/radar/actor-explorer";
import { FeatureCard } from "@/components/ui/feature-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function SectorOverview() {
  return (
    <section className="shell section chapter" id="panorama" tabIndex={-1}>
      <SectionHeading chapterId="panorama" label="Panorama del sector" title="Dos mercados, distintas decisiones">
        Los parques abastecen al sistema. Los techos cubren el consumo propio y entregan el sobrante a la red.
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
      <ActorExplorer />
    </section>
  );
}
