"use client";

import { useState } from "react";
import { RadialRings } from "@/components/ui/radial-rings";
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

const concepts = [
  { tag: "Oferta y demanda", title: "El precio nace en una subasta diaria", body: "La bolsa sale de las ofertas diarias de los generadores y cambia con el agua, los combustibles y el consumo (XM). Con 36,1 % de térmica, octubre costó $615,5/kWh." },
  { tag: "Cobertura del riesgo", title: "Los contratos amortiguan", body: "Los comercializadores estuvieron expuestos a la bolsa en 14,4 % de su energía, y esa parte costó $640.472 millones. El resto estaba cubierto por contratos." },
  { tag: "Seguro por disponibilidad", title: "Se paga por estar listo", body: "El Cargo por Confiabilidad remunera a quien se compromete a entregar cuando falta energía. En octubre se activó el 16,6 % de esas obligaciones y trasladó $64,5/kWh a la tarifa." },
];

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
          <p className="price-note">La solar aportó 7,7 % de la energía, con 11,7 % de la capacidad: solo produce de día. De noche el sistema depende del agua y las térmicas.</p>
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
          <p className="price-note">En un año la bolsa subió {num.format(gap)} % y los contratos {num.format(gapC)} %. Quien compró por contrato casi no sintió el salto.</p>
          <SourceNote dark items={[{ name: "XM · octubre de 2026", href: sources.market }, { name: "octubre de 2025", href: sources.marketOct25 }]} />
        </article>
      </div>

      <div className="grid gap-4 md:grid-cols-3 price-concepts">
        {concepts.map(({ tag, title, body }) => (
          <article key={tag} className="nudge-card">
            <p className="concept-tag">{tag}</p>
            <h4>{title}</h4>
            <p>{body}</p>
          </article>
        ))}
      </div>

      <SourceNote items={[{ name: "XM · octubre de 2026 (precios, contratos, confiabilidad)", href: sources.market }]} />

      <aside className="auction">
        <div className="auction-copy">
          <p className="mono-label">Subasta de energía limpia · julio de 2026</p>
          <h3>El país ya compra solar y baterías a largo plazo</h3>
          <p>Contratos a 15 años con solar y baterías. Por cada 10 MW de solar se adjudicó apenas 1 MW de baterías, aunque los agentes dijeron que contratarían más de 15.400 MWh/día. El cuello de botella es almacenar.</p>
          <p className="auction-chip"><b>15.400</b> MWh/día de interés en baterías</p>
        </div>
        <div className="auction-rings">
          <RadialRings stroke={17} gap={4} label="Potencia adjudicada: 995 MW de solar y unos 100 MW de baterías, 10 % de la solar." rings={[{ pct: 100, color: "#deeb93" }, { pct: (100 / 995) * 100, color: "#8fd14f" }]}>
            <b>10 : 1</b>
            <small>solar por batería</small>
          </RadialRings>
          <ul>
            <li><i style={{ background: "#deeb93" }} aria-hidden="true" /><span><strong>995 MW</strong> de solar adjudicada</span></li>
            <li><i style={{ background: "#8fd14f" }} aria-hidden="true" /><span><strong>~100 MW</strong> de baterías, el 10 % de la solar</span></li>
            <li className="auction-plain"><span>Los contratos cubren cerca del <strong>3 %</strong> de la demanda regulada.</span></li>
          </ul>
        </div>
        <SourceNote dark items={[{ name: "MinEnergía · subasta de energías limpias", href: sources.auction }]} />
      </aside>
    </section>
  );
}
