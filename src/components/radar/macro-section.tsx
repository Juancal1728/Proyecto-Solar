import { macroDrivers } from "@/data/radar.data";
import { SectionHeading } from "@/components/ui/section-heading";
import { SourceLink } from "@/components/ui/source-link";

export function MacroSection() {
  return (
    <div className="section-tint">
      <section className="shell section chapter" id="macro" tabIndex={-1}>
        <SectionHeading label="Entorno macroeconómico" title="La financiación y el dólar mueven la inversión">
          La tasa de interés afecta el crédito. El tipo de cambio incide en los precios locales de los equipos importados.
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-2">
          {macroDrivers.map(({ value, title, body, references }) => (
            <article key={title} className="macro-card">
              <p className="macro-number">{value}</p>
              <h3>{title}</h3>
              <p>{body}</p>
              <div className="source-list">
                {references.map(({ href, name }) => <SourceLink key={name} href={href}>{name}</SourceLink>)}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
