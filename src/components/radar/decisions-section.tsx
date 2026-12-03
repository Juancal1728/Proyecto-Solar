import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { SavingsCalculator } from "./savings-calculator";

export function DecisionsSection() {
  return (
    <div className="investment-band">
      <section className="shell section chapter" id="inversion" tabIndex={-1}>
        <SectionHeading chapterId="inversion" label="Decisiones intertemporales" title="Pagar hoy para ahorrar mañana">
          Los paneles se pagan al inicio. Cuánto conviene invertir depende del valor actual de los ahorros y del costo de financiar la instalación.
        </SectionHeading>
        <div className="decision-feature">
          <div className="investment-copy">
            <h3>La tasa puede cambiar la decisión</h3>
            <p>Con una inversión inicial hipotética de $44 millones COP y los ahorros netos del ejemplo, el proyecto crea valor al 8 % y lo pierde al 12,25 %. El hogar puede esperar, reducir el tamaño del sistema o buscar financiación más barata.</p>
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
