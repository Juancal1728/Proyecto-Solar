import { SectionHeading } from "@/components/ui/section-heading";
import { PresentValue } from "./concept-charts";

export function DecisionsSection() {
  return (
    <div className="investment-band">
      <section className="shell section chapter" id="inversion" tabIndex={-1}>
        <SectionHeading chapterId="inversion" label="Concepto 1 · Decisiones intertemporales" title="Pagar hoy para ahorrar mañana">
          El panel se paga hoy y el ahorro llega durante 25 años. La tasa de descuento decide si vale la pena.
        </SectionHeading>
        <div className="cc-solo"><PresentValue /></div>
      </section>
    </div>
  );
}
