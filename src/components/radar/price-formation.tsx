"use client";

import { useState } from "react";
import { SourceNote } from "@/components/ui/source-note";
import { sources } from "@/data/radar.data";
import { Budget } from "./concept-charts";
import { SectionHeading } from "@/components/ui/section-heading";

const num = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 1 });

const mix = [
  { label: "Hidráulica", value: 54.8, tone: "#3f7f00" },
  { label: "Térmica", value: 36.1, tone: "#111110" },
  { label: "Solar", value: 7.7, tone: "#deeb93" },
  { label: "Biomasa", value: 1.3, tone: "#8fd14f" },
  { label: "Eólica", value: 0.2, tone: "#b9b9ad" },
];

const years = {
  "2025": { bolsa: 176.3, contratos: 310, sub: "Octubre de 2025" },
  "2026": { bolsa: 615.5, contratos: 335.6, sub: "Octubre de 2026" },
} as const;

export function PriceFormation() {
  const [year, setYear] = useState<keyof typeof years>("2026");
  const y = years[year];
  const max = 700;
  const gap = 249.2; // variación publicada por XM
  const gapC = ((years["2026"].contratos / years["2025"].contratos - 1) * 100);

  return (
    <section className="shell section chapter" id="precio" tabIndex={-1}>
      <SectionHeading chapterId="precio" label="Cómo se forma el precio" title="La bolsa se disparó, los contratos casi no">
        Casi toda la energía se vende por contrato, no en la bolsa diaria. Por eso el excedente solar debe venderse a precio de contrato.
      </SectionHeading>
      <div className="cc-solo"><Budget /></div>

      <div className="grid gap-5 md:grid-cols-2">
        <article className="price-card">
          <p className="mono-label">De dónde viene la energía · oct. 2026</p>
          <div className="mix-bar" role="img" aria-label="Generación de octubre de 2026: hidráulica 54,8 %, térmica 36,1 %, solar 7,7 %, biomasa 1,3 %, eólica 0,2 %">
            {mix.map(({ label, value, tone }) => <i key={label} style={{ width: `${value}%`, background: tone }} />)}
          </div>
          <ul className="mix-legend">
            {mix.map(({ label, value, tone }) => <li key={label}><i style={{ background: tone }} />{label}<b>{num.format(value)} %</b></li>)}
          </ul>
          <p className="price-note">La solar es 11,7 % de la capacidad pero aporta 7,7 % de la energía.</p>
        </article>

        <article className="price-card price-card-dark">
          <p className="mono-label">Bolsa frente a contratos</p>
          <div className="app-seg price-seg" role="group" aria-label="Año de comparación">
            {(Object.keys(years) as (keyof typeof years)[]).map((k) => (
              <button key={k} type="button" aria-pressed={year === k} onClick={() => setYear(k)}>{years[k].sub}</button>
            ))}
          </div>
          <ul className="price-bars">
            <li><span>Precio de bolsa</span><i style={{ width: `${(y.bolsa / max) * 100}%` }} /><b>${num.format(y.bolsa)}</b></li>
            <li><span>Contratos, mercado regulado</span><i data-c="true" style={{ width: `${(y.contratos / max) * 100}%` }} /><b>${num.format(y.contratos)}</b></li>
          </ul>
          <p className="price-note">En un año: bolsa +{num.format(gap)} %, contratos +{num.format(gapC)} %.</p>
          <SourceNote dark items={[{ name: "XM · octubre de 2026", href: sources.market }, { name: "octubre de 2025", href: sources.marketOct25 }]} />
        </article>
      </div>

      <SourceNote items={[{ name: "XM · octubre de 2026 (precios, contratos, confiabilidad)", href: sources.market }]} />
    </section>
  );
}
