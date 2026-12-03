import { riskCases } from "@/data/radar.data";
import { FeatureCard } from "@/components/ui/feature-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function RiskSection() {
  return (
    <section className="shell section chapter" id="riesgo" tabIndex={-1}>
      <SectionHeading chapterId="riesgo" label="Conceptos 2 y 3 · Información e incertidumbre" title="En quién confiar y qué riesgo asumir">
        El cliente no puede saber antes de pagar si el equipo y el instalador son buenos. Y tanto hogares como generadores enfrentan precios de energía muy volátiles. Las dos cosas cambian cómo deciden.
      </SectionHeading>
      <div className="grid gap-5 md:grid-cols-2">
        {riskCases.map(({ title, points }) => (
          <FeatureCard key={title} title={title}>
            <dl className="concepts">
              {points.map(({ title, body }) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{body}</dd>
                </div>
              ))}
            </dl>
          </FeatureCard>
        ))}
      </div>
    </section>
  );
}
