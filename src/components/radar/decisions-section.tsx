import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { SavingsCalculator } from "./savings-calculator";

export function DecisionsSection() {
  return (
    <div className="investment-band">
      <section className="shell section chapter" id="inversion" tabIndex={-1}>
        <SectionHeading chapterId="inversion" label="Concepto 1 · Decisiones intertemporales" title="Pagar hoy para ahorrar mañana">
          Un panel se paga casi todo hoy y el ahorro en la factura llega durante unos 25 años. El hogar compara la inversión con el valor presente de esos ahorros, y ahí la tasa de descuento decide.
        </SectionHeading>
        <div className="decision-feature">
          <div className="investment-copy">
            <h3>La tasa puede cambiar la decisión</h3>
            <p>El mismo ahorro de $4,8 millones al año vale $51,2 millones hoy si la tasa es 8 %, y $37 millones si es 12,25 %: <strong>28 % menos</strong>. Con una inversión hipotética de $44 millones, el proyecto crea valor al 8 % y lo destruye al 12,25 %.</p>
            <p>Por eso un hogar impaciente o con crédito caro pospone una inversión que sería rentable, y la financiación pesa tanto como el precio del panel.</p>
            <div className="equipment-visual panel-render">
              <Image src="/photovoltaic-module-cutout.webp" alt="Render de un módulo fotovoltaico visto en diagonal" fill sizes="(max-width: 640px) 90vw, 440px" />
            </div>
          </div>
          <SavingsCalculator />
        </div>
      </section>
    </div>
  );
}
