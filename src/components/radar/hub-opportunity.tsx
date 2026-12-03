import { hubOpportunities } from "@/data/radar.data";
import { SectionHeading } from "@/components/ui/section-heading";
import { HomePhoneDemo } from "./home-phone-demo";
import { HubProposal } from "./hub-proposal";

export function HubOpportunity() {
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
        <h3 className="hub-heading">Prototipo de la oportunidad 1: la app para hogares</h3>
        <HomePhoneDemo />
        <HubProposal />
      </section>
    </div>
  );
}
