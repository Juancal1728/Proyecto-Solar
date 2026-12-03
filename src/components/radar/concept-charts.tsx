"use client";

import { useState } from "react";
import { homeScenarios, simulateHome } from "@/data/home-energy.data";

const W = 300, H = 220, X0 = 38, X1 = 286, Y0 = 186, Y1 = 14;
const mm = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 1 });

function Axes({ x, y }: { x: string; y: string }) {
  return (
    <g>
      <line x1={X0} y1={Y0} x2={X1} y2={Y0} className="cc-axis" />
      <line x1={X0} y1={Y0} x2={X0} y2={Y1} className="cc-axis" />
      <text x={(X0 + X1) / 2} y={H - 8} textAnchor="middle" className="cc-label">{x}</text>
      <text x={11} y={(Y0 + Y1) / 2} textAnchor="middle" className="cc-label" transform={`rotate(-90 11 ${(Y0 + Y1) / 2})`}>{y}</text>
    </g>
  );
}

function SupplyDemand() {
  const [ev, setEv] = useState(false);
  const px = (q: number) => X0 + q * 24.8;
  const py = (p: number) => Y0 - p * 16.8;
  const sup = (q: number) => 0.6 + 0.085 * q * q;
  const dem = (q: number, s: number) => 9 - 0.6 * (q - s);
  const eq = (s: number) => {
    const a = 9 + 0.6 * s;
    const q = (-0.6 + Math.sqrt(0.36 + 4 * 0.085 * (a - 0.6))) / 0.17;
    return { q, p: sup(q) };
  };
  const path = (f: (q: number) => number, from: number, to: number) =>
    Array.from({ length: 41 }, (_, i) => from + ((to - from) * i) / 40).map((q, i) => `${i ? "L" : "M"}${px(q).toFixed(1)},${py(f(q)).toFixed(1)}`).join(" ");
  const e0 = eq(0), e1 = eq(1.8), now = ev ? e1 : e0;
  return (
    <article className="cc-card">
      <p className="cc-tag">Micro · Demanda y oferta</p>
      <h3>Más carros eléctricos, bolsa más cara</h3>
      <div className="cc-seg" role="group" aria-label="Escenario">
        <button type="button" aria-pressed={!ev} onClick={() => setEv(false)}>Hoy</button>
        <button type="button" aria-pressed={ev} onClick={() => setEv(true)}>Con más carros y aire</button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Curvas de oferta y demanda de energía">
        <Axes x="Energía (GWh)" y="Precio en bolsa" />
        <path d={path(sup, 0.3, 9.4)} className="cc-line cc-sup" />
        <path d={path((q) => dem(q, 0), 0, 9.9)} className={`cc-line cc-dem${ev ? " is-ghost" : ""}`} />
        {ev && <path d={path((q) => dem(q, 1.8), 1.8, 9.9)} className="cc-line cc-dem2" />}
        <text x={px(9.2)} y={py(sup(9.2)) - 6} textAnchor="end" className="cc-tx">Oferta firme</text>
        <text x={px(0.4)} y={py(8.7) - 4} className="cc-tx">Demanda</text>
        <line x1={X0} y1={py(now.p)} x2={px(now.q)} y2={py(now.p)} className="cc-guide" />
        <line x1={px(now.q)} y1={py(now.p)} x2={px(now.q)} y2={Y0} className="cc-guide" />
        <circle cx={px(now.q)} cy={py(now.p)} r={5} className="cc-dot" />
      </svg>
      <p className="cc-read"><b>{ev ? "La demanda se corre a la derecha" : "Punto de equilibrio actual"}.</b> {ev ? `El precio sube ${Math.round((e1.p / e0.p - 1) * 100)} % porque la oferta firme no crece igual.` : "Donde se cruzan oferta y demanda se fija el precio."}</p>
    </article>
  );
}

function Budget() {
  const states = [
    { id: "hoy", label: "Hoy", xi: 10 },
    { id: "tarifa", label: "Sube la tarifa", xi: 7.1 },
    { id: "solar", label: "Con techo solar", xi: 16.7 },
  ] as const;
  const [id, setId] = useState<(typeof states)[number]["id"]>("tarifa");
  const cur = states.find((s) => s.id === id)!;
  const px = (x: number) => X0 + x * 13.8;
  const py = (y: number) => Y0 - y * 16.8;
  const ox = cur.xi / 2, oy = 5, k = ox * oy;
  const ind = Array.from({ length: 40 }, (_, i) => 1.6 + i * 0.4).filter((x) => k / x <= 10 && x <= 18).map((x, i) => `${i ? "L" : "M"}${px(x).toFixed(1)},${py(k / x).toFixed(1)}`).join(" ");
  const text = { hoy: "Con el ingreso de hoy, la familia elige cuánta energía y cuántos otros bienes comprar.", tarifa: "La recta gira hacia adentro: la energía es más cara, se compra menos y quedan menos otros bienes.", solar: "El techo baja el precio efectivo del kWh: la recta gira hacia afuera y alcanza más energía y más otros bienes." }[id];
  return (
    <article className="cc-card">
      <p className="cc-tag">Micro · Restricción presupuestal</p>
      <h3>La tarifa mueve lo que alcanza a comprar la familia</h3>
      <div className="cc-seg" role="group" aria-label="Escenario">
        {states.map((s) => <button key={s.id} type="button" aria-pressed={id === s.id} onClick={() => setId(s.id)}>{s.label}</button>)}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Recta presupuestal y elección óptima">
        <Axes x="Energía eléctrica (kWh)" y="Otros bienes" />
        {id !== "hoy" && <line x1={px(0)} y1={py(10)} x2={px(10)} y2={py(0)} className="cc-line cc-ghostline" />}
        <line x1={px(0)} y1={py(10)} x2={px(cur.xi)} y2={py(0)} className="cc-line cc-budget" />
        <path d={ind} className="cc-line cc-ind" />
        <circle cx={px(ox)} cy={py(oy)} r={5} className="cc-dot" />
        <text x={px(ox) + 8} y={py(oy) - 8} className="cc-tx">Elección óptima</text>
      </svg>
      <p className="cc-read"><b>{cur.label}.</b> {text}</p>
    </article>
  );
}

function PresentValue() {
  const base = simulateHome(homeScenarios[1], "evening");
  const cost = homeScenarios[1].equipmentCost, annual = base.monthlySavings * 12, years = 25;
  const [rate, setRate] = useState(12.25);
  const npv = (r: number) => (r === 0 ? annual * years : annual * ((1 - Math.pow(1 + r / 100, -years)) / (r / 100))) - cost;
  let lo = 0.1, hi = 60;
  for (let i = 0; i < 50; i++) { const mid = (lo + hi) / 2; if (npv(mid) > 0) lo = mid; else hi = mid; }
  const irr = lo;
  const ymin = -8e6, ymax = 26e6;
  const px = (r: number) => X0 + (r / 25) * (X1 - X0);
  const py = (v: number) => Y0 - ((v - ymin) / (ymax - ymin)) * (Y0 - Y1);
  const curve = Array.from({ length: 51 }, (_, i) => i * 0.5).map((r, i) => `${i ? "L" : "M"}${px(r).toFixed(1)},${py(npv(Math.max(r, 0.01))).toFixed(1)}`).join(" ");
  const v = npv(Math.max(rate, 0.01));
  return (
    <article className="cc-card">
      <p className="cc-tag">Micro y macro · Valor presente y tasa de interés</p>
      <h3>La tasa decide si el panel crea valor</h3>
      <label className="cc-range">Tasa de descuento: <b>{mm.format(rate).replace(".", ",")} %</b>
        <input type="range" min={0.5} max={25} step={0.25} value={rate} onChange={(e) => setRate(Number(e.target.value))} />
      </label>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Valor presente neto según la tasa de descuento">
        <Axes x="Tasa de descuento (%)" y="Valor presente neto" />
        <line x1={X0} y1={py(0)} x2={X1} y2={py(0)} className="cc-zero" />
        <text x={X1} y={py(0) - 4} textAnchor="end" className="cc-tx">Ni gana ni pierde</text>
        <path d={curve} className="cc-line cc-npv" />
        <line x1={px(rate)} y1={py(v)} x2={px(rate)} y2={Y0} className="cc-guide" />
        <circle cx={px(rate)} cy={py(v)} r={5} className={`cc-dot${v < 0 ? " is-neg" : ""}`} />
        <circle cx={px(Math.min(irr, 25))} cy={py(0)} r={3.5} className="cc-irr" />
      </svg>
      <p className="cc-read"><b>{Math.abs(v) < 5e4 ? "Con esta tasa el proyecto queda justo en el punto de equilibrio." : `${v >= 0 ? "Con esta tasa el proyecto crea valor" : "Con esta tasa el proyecto destruye valor"}: ${v >= 0 ? "+" : "−"}$${mm.format(Math.abs(v) / 1e6).replace(".", ",")} millones.`}</b> El proyecto deja de convenir por encima de {mm.format(irr).replace(".", ",")} %. Ahorro de ${mm.format(annual / 1e6).replace(".", ",")} millones al año durante {years} años contra una inversión de ${mm.format(cost / 1e6).replace(".", ",")} millones.</p>
    </article>
  );
}

export function ConceptCharts() {
  return (
    <section className="shell section" id="graficas" aria-labelledby="cc-title">
      <p className="mono-label">Los conceptos en gráficas</p>
      <h2 id="cc-title" className="syn-title">Tres ideas de economía que se ven en una curva</h2>
      <div className="cc-grid">
        <SupplyDemand />
        <Budget />
        <PresentValue />
      </div>
      <p className="cc-note">Ilustraciones del equipo: las curvas de oferta, demanda y presupuesto son esquemáticas y exageran el giro para que se vea. El valor presente usa el simulador de la casa (ahorro mensual, inversión de $11 millones y 25 años).</p>
    </section>
  );
}
