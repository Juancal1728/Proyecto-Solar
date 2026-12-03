import Image from "next/image";
import { SourceNote } from "@/components/ui/source-note";
import { sources } from "@/data/radar.data";
import { SectionHeading } from "@/components/ui/section-heading";
import { PresentValue } from "./concept-charts";
import { SavingsCalculator } from "./savings-calculator";
import { TaxIncentives } from "./tax-incentives";

export function DecisionsSection() {
  return (
    <div className="investment-band">
      <section className="shell section chapter" id="inversion" tabIndex={-1}>
        <SectionHeading chapterId="inversion" label="Concepto 1 · Decisiones intertemporales" title="Pagar hoy para ahorrar mañana">
          El panel se paga hoy y el ahorro llega durante 25 años. La tasa de descuento decide si vale la pena.
        </SectionHeading>
        <div className="cc-solo"><PresentValue /></div>
        <div className="decision-feature">
          <div className="investment-copy">
            <p className="mono-label">Lo que cambia la tasa</p>
            <p className="big-stat">−28<small> %</small></p>
            <p className="big-stat-label">de valor presente al pasar de 8 % a 12,25 %</p>
            <h3>La tasa puede cambiar la decisión</h3>
            <p>El mismo ahorro de $4,8 millones al año vale <strong>$51,2 millones</strong> hoy con una tasa de 8 % y <strong>$37 millones</strong> con 12,25 %. Con una inversión de $44 millones, el proyecto crea valor en el primer caso y lo destruye en el segundo.</p>
            <p>Por eso un hogar impaciente o con crédito caro pospone una inversión rentable: la financiación pesa tanto como el precio del panel.</p>
            <SourceNote items={[{ name: "Cálculo del equipo con la tasa del BanRep (12,25 %)", href: sources.rateHold }]} />
            <div className="equipment-visual panel-render">
              <Image src="/photovoltaic-module-cutout.webp" alt="Render de un módulo fotovoltaico visto en diagonal" fill sizes="(max-width: 640px) 90vw, 440px" />
            </div>
          </div>
          <SavingsCalculator />
        </div>
        <TaxIncentives />
      </section>
    </div>
  );
}
