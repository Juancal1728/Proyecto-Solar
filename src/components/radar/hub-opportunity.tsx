import { closingMessage, hubOpportunities } from "@/data/radar.data";
import { SectionHeading } from "@/components/ui/section-heading";
import { HomePhoneDemo } from "./home-phone-demo";
import { AdoptionSection } from "./adoption-section";

export function HubOpportunity() {
  return (
    <div className="hub-band">
      <section className="shell section chapter" id="hub" tabIndex={-1}>
        <SectionHeading chapterId="hub" label="Oportunidad para el Hub" title="Tres formas de crear valor desde el Hub">
          Cada oportunidad responde a una de las fallas que encontramos: decisiones de inversión con tasas altas, información asimétrica entre instaladores y clientes, y proyectos que no logran conectarse ni financiarse.
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-3">
          {hubOpportunities.map(({ title, concept, body }, index) => (
            <article key={title} className="opportunity-card">
              <span className="opportunity-number" aria-hidden="true">{index + 1}</span>
              <p className="concept-tag">{concept}</p>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <AdoptionSection />
        <h3 className="hub-heading">Prototipo de la oportunidad 1: la app para hogares</h3>
        <HomePhoneDemo />
        <div className="hub-evidence">
          <p>MinEnergía reportó <strong>24.447 techos y sistemas registrados</strong> en mayo de 2026. La UPME observó que el consumo eléctrico residencial creció <strong>6,7 %</strong> en el primer semestre de 2024 frente al mismo periodo de 2023, en buena parte por el mayor uso de climatización durante El Niño.</p>
          <p>Con un piloto en Cali, una familia podría explorar el ahorro con su factura, validar el techo con un instalador verificado y comparar cuánto vale autoconsumir, almacenar o entregar un excedente.</p>
        </div>
        <p className="closing-message">{closingMessage}</p>
      </section>
    </div>
  );
}
