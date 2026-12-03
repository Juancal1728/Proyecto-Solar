import { hubOpportunities } from "@/data/radar.data";
import { FeatureCard } from "@/components/ui/feature-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { HomeEnergyDemo } from "./home-energy-demo";

export function HubOpportunity() {
  return (
    <div className="hub-band">
      <section className="shell section chapter" id="hub" tabIndex={-1}>
        <SectionHeading chapterId="hub" label="Oportunidad para el Hub" title="Cuánto podés ahorrar antes de instalar">
          Una app podría convertir la factura y los hábitos de una familia en escenarios comparables. La maqueta muestra dónde irían los paneles y cómo cambiarían las compras de energía cuando se usa cada equipo.
        </SectionHeading>
        <HomeEnergyDemo />
        <div className="hub-evidence">
          <p>MinEnergía reportó <strong>24.447 techos y sistemas registrados</strong> en mayo de 2026. La UPME observó que el consumo eléctrico residencial creció <strong>6,7 %</strong> en el primer semestre de 2024 frente al mismo periodo de 2023, en buena parte por el mayor uso de climatización durante El Niño.</p>
          <p>En el piloto, una familia podría explorar el ahorro con su factura y validar el techo con un instalador. También podría comparar cuánto vale autoconsumir, almacenar o entregar un excedente según su esquema comercial.</p>
        </div>
        <h3 className="hub-heading">Cómo probarlo con hogares e instaladores</h3>
        <div className="grid gap-5 md:grid-cols-3">
          {hubOpportunities.map(({ title, body }) => <FeatureCard key={title} title={title}><p>{body}</p></FeatureCard>)}
        </div>
      </section>
    </div>
  );
}
