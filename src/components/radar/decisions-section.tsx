import { riskCases } from "@/data/radar.data";
import { FeatureCard } from "@/components/ui/feature-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SourceLink } from "@/components/ui/source-link";
import { SavingsCalculator } from "./savings-calculator";

export function DecisionsSection() {
  return (
    <section className="shell section" id="inversion">
      <SectionHeading label="Microeconomía" title="Qué cambia la decisión de invertir">
        Los paneles se pagan al inicio. Cuánto conviene invertir depende del valor actual de los ahorros, la calidad del proveedor y la exposición a riesgos futuros.
      </SectionHeading>
      <div className="decision-feature">
        <div className="investment-copy">
          <h3>Pagar hoy para ahorrar mañana</h3>
          <p>Con una inversión inicial hipotética de $44 millones COP y los ahorros netos del ejemplo, el proyecto crea valor al 8 % y lo pierde al 12,25 %. El hogar puede esperar, reducir el tamaño del sistema o buscar financiación más barata.</p>
        </div>
        <SavingsCalculator />
      </div>
      <div className="grid gap-5 md:grid-cols-2" id="riesgo">
        {riskCases.map(({ title, points }) => (
          <FeatureCard key={title} title={title}>
            <dl className="concepts">
              {points.map(({ title, body, reference }) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{body}{reference && <> <SourceLink href={reference.href}>{reference.name}</SourceLink></>}</dd>
                </div>
              ))}
            </dl>
          </FeatureCard>
        ))}
      </div>
    </section>
  );
}
