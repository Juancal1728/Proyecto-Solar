import { closingMessage, hubOpportunities, sources } from "@/data/radar.data";
import { SourceNote } from "@/components/ui/source-note";
import { SectionHeading } from "@/components/ui/section-heading";
import { HomePhoneDemo } from "./home-phone-demo";
import { AdoptionSection } from "./adoption-section";
import { homeScenarios, simulateHome } from "@/data/home-energy.data";

const cop = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });

export function HubOpportunity() {
  const base = simulateHome(homeScenarios[1], "evening");
  return (
    <div className="hub-band">
      <section className="shell section chapter" id="hub" tabIndex={-1}>
        <SectionHeading chapterId="hub" label="Oportunidad para el Hub" title="Tres formas de crear valor desde el Hub">
          Cada una responde a una falla que encontramos en el sector.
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
        <div className="hub-proposal">
          <p className="mono-label">La propuesta para el Hub</p>
          <h3>Una app para hogares, un bloque de excedentes y una red de confianza</h3>
          <ol>
            <li><b>Qué</b><span>App que muestra la casa, el gasto por aparato y cuánto vale el excedente.</span></li>
            <li><b>Cómo</b><span>Empujones de comportamiento (cuota en la factura, precios de referencia, vecinos) y venta en bloque a precio de contratos.</span></li>
            <li><b>Confianza</b><span>Instaladores verificados y validación técnica del techo, para reducir la información asimétrica.</span></li>
            <li><b>Piloto</b><span>Un barrio de Cali con un grupo de instaladores verificados. Hoy hay {" "}<strong>24.447</strong> techos y sistemas registrados en el país (MinEnergía, mayo de 2026).</span></li>
          </ol>
          <SourceNote dark items={[{ name: "MinEnergía · techos registrados", href: sources.rooftops }]} />
        </div>
        <div className="closing-figure">
          <small>Una casa con paneles en Cali</small>
          <strong>${cop.format(base.monthlySavings)}</strong>
          <span>de ahorro cada mes y la inversión se recupera en {base.paybackYears?.toFixed(1).replace(".", ",")} años</span>
          <em>{closingMessage}</em>
        </div>
      </section>
    </div>
  );
}
