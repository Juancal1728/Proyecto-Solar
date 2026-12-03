"use client";

import { useState } from "react";
import { CartesianGrid, ComposedChart, Legend, Line, LineChart, ReferenceDot, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { homeAssumptions, homeScenarios, simulateHome } from "@/data/home-energy.data";

const nf1 = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 1 });
const nf0 = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });
const tick = { fontSize: 11, fill: "#111110a0" };
const axisLabel = { fontSize: 12, fill: "#111110b3" };

export function Budget() {
  const states = [
    { id: "hoy", label: "Hoy", price: homeAssumptions.importPrice },
    { id: "tarifa", label: "Sube la tarifa 40 %", price: Math.round(homeAssumptions.importPrice * 1.4) },
    { id: "solar", label: "Con techo solar", price: Math.round(homeAssumptions.importPrice * 0.6) },
  ] as const;
  const [id, setId] = useState<(typeof states)[number]["id"]>("tarifa");
  const cur = states.find((s) => s.id === id)!;
  const M = 1_000_000, alpha = 0.2;
  const line = (price: number) => [{ x: 0, y: M / 1000 }, { x: M / price, y: 0 }];
  const xo = (alpha * M) / cur.price, yo = ((1 - alpha) * M) / 1000;
  const k = Math.pow(xo, alpha) * Math.pow(yo, 1 - alpha);
  const ind = Array.from({ length: 60 }, (_, i) => 40 + i * 34).map((x) => ({ x, y: Math.pow(k / Math.pow(x, alpha), 1 / (1 - alpha)) })).filter((p) => p.y <= 1000);
  const text = {
    hoy: "Con el ingreso de hoy, la familia reparte su plata entre energía y otros bienes.",
    tarifa: "La recta gira hacia adentro: la energía es más cara, se compran menos kWh y queda menos para otros bienes.",
    solar: "El techo baja el precio efectivo del kWh: la recta gira hacia afuera y alcanza más energía y más otros bienes.",
  }[id];
  return (
    <article className="cc-card">
      <p className="cc-tag">Micro · Restricción presupuestal</p>
      <h3>La tarifa mueve lo que alcanza a comprar la familia</h3>
      <div className="cc-seg" role="group" aria-label="Escenario">
        {states.map((s) => <button key={s.id} type="button" aria-pressed={id === s.id} onClick={() => setId(s.id)}>{s.label}</button>)}
      </div>
      <dl className="cc-stats">
        <div><dt>Precio del kWh</dt><dd>${nf0.format(cur.price)}</dd></div>
        <div><dt>Energía que compra</dt><dd>{nf0.format(xo)} kWh/mes</dd></div>
        <div><dt>Otros bienes</dt><dd>${nf0.format(yo)} mil</dd></div>
      </dl>
      <div className="cc-plot">
        <ResponsiveContainer width="100%" height={330}>
          <ComposedChart margin={{ top: 10, right: 16, left: 6, bottom: 22 }}>
            <CartesianGrid stroke="#11111418" strokeDasharray="3 3" />
            <XAxis type="number" dataKey="x" domain={[0, 2000]} ticks={[0, 500, 1000, 1500, 2000]} tick={tick} tickLine={false} label={{ value: "Energía eléctrica (kWh al mes)", position: "insideBottom", offset: -12, ...axisLabel }} />
            <YAxis type="number" dataKey="y" domain={[0, 1000]} ticks={[0, 250, 500, 750, 1000]} tick={tick} tickLine={false} width={44} label={{ value: "Otros bienes (miles de $)", angle: -90, position: "insideLeft", offset: 4, style: { ...axisLabel, textAnchor: "middle" } }} />
            <Tooltip formatter={(v) => nf0.format(v as number)} />
            <Legend verticalAlign="top" height={28} iconType="plainline" wrapperStyle={{ fontSize: 12 }} />
            {id !== "hoy" && <Line name="Restricción de hoy" data={line(states[0].price)} dataKey="y" stroke="#8a8a7d" strokeDasharray="5 5" strokeWidth={2} dot={false} isAnimationActive={false} />}
            <Line name={`Restricción: ${cur.label.toLowerCase()}`} data={line(cur.price)} dataKey="y" stroke="#3f7f00" strokeWidth={3} dot={false} isAnimationActive={false} />
            <Line name="Curva de indiferencia" data={ind} dataKey="y" stroke="#111110" strokeDasharray="2 4" strokeWidth={2} dot={false} isAnimationActive={false} />
            <ReferenceDot x={xo} y={yo} r={6} fill="#58a700" stroke="#fff" strokeWidth={2} label={{ value: "Elección óptima", position: "top", fontSize: 12, fontWeight: 700, fill: "#111110" }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <p className="cc-read">{text}</p>
      <p className="cc-src">Fuente: elaboración propia, ilustración. Precio de referencia del simulador ($850/kWh), ingreso de $1 millón al mes y preferencia que destina 20 % a energía.</p>
    </article>
  );
}

export function PresentValue() {
  const base = simulateHome(homeScenarios[1], "evening");
  const cost = homeScenarios[1].equipmentCost, annual = base.monthlySavings * 12, years = 25;
  const [rate, setRate] = useState(12.25);
  const npv = (r: number) => (annual * ((1 - Math.pow(1 + r / 100, -years)) / (r / 100)) - cost) / 1e6;
  let lo = 0.1, hi = 60;
  for (let i = 0; i < 50; i++) { const mid = (lo + hi) / 2; if (npv(mid) > 0) lo = mid; else hi = mid; }
  const irr = lo;
  const data = Array.from({ length: 50 }, (_, i) => ({ r: (i + 1) * 0.5, vpn: Number(npv((i + 1) * 0.5).toFixed(2)) }));
  const v = npv(rate);
  const fm = (n: number) => nf1.format(Math.abs(n));
  return (
    <article className="cc-card">
      <p className="cc-tag">Micro y macro · Valor presente y tasa de interés</p>
      <h3>La tasa decide si el panel crea valor</h3>
      <label className="cc-range">Tasa de descuento: <b>{nf1.format(rate)} %</b>
        <input type="range" min={0.5} max={25} step={0.25} value={rate} onChange={(e) => setRate(Number(e.target.value))} />
      </label>
      <dl className="cc-stats">
        <div><dt>Inversión</dt><dd>${fm(cost / 1e6)} millones</dd></div>
        <div><dt>Ahorro por año</dt><dd>${fm(annual / 1e6)} millones</dd></div>
        <div><dt>Valor presente neto</dt><dd className={v < 0 ? "is-neg" : "is-pos"}>{v < 0 ? "−" : "+"}${fm(v)} millones</dd></div>
      </dl>
      <div className="cc-plot">
        <ResponsiveContainer width="100%" height={330}>
          <LineChart data={data} margin={{ top: 14, right: 16, left: 6, bottom: 22 }}>
            <CartesianGrid stroke="#11111418" strokeDasharray="3 3" />
            <XAxis type="number" dataKey="r" domain={[0, 25]} ticks={[0, 5, 10, 15, 20, 25]} tickFormatter={(t) => `${t} %`} tick={tick} tickLine={false} label={{ value: "Tasa de descuento", position: "insideBottom", offset: -12, ...axisLabel }} />
            <YAxis tick={tick} tickLine={false} width={44} tickFormatter={(t) => nf0.format(t as number)} label={{ value: "Valor presente neto (millones de $)", angle: -90, position: "insideLeft", offset: 4, style: { ...axisLabel, textAnchor: "middle" } }} />
            <Tooltip formatter={(val) => [`${nf1.format(val as number)} millones`, "Valor presente neto"]} labelFormatter={(l) => `Tasa ${l} %`} />
            <ReferenceLine y={0} stroke="#111110" strokeWidth={1.5} label={{ value: "Ni gana ni pierde", position: "insideTopRight", fontSize: 12, fill: "#111110b3" }} />
            <ReferenceLine x={irr} stroke="#d64545" strokeDasharray="4 4" label={{ value: `Punto de equilibrio ${nf1.format(irr)} %`, position: "top", fontSize: 12, fill: "#d64545" }} />
            <Line type="monotone" dataKey="vpn" stroke="#58a700" strokeWidth={3} dot={false} isAnimationActive={false} />
            <ReferenceDot x={rate} y={v} r={6} fill={v < 0 ? "#d64545" : "#58a700"} stroke="#fff" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="cc-read"><b>{Math.abs(v) < 0.05 ? "Con esta tasa el proyecto queda justo en el punto de equilibrio." : v >= 0 ? "Con esta tasa el proyecto crea valor." : "Con esta tasa el proyecto destruye valor."}</b> Por encima de {nf1.format(irr)} % deja de convenir. Mueve la tasa y mira cómo cambia el punto.</p>
      <p className="cc-src">Fuente: elaboración propia con el simulador de la casa (ahorro mensual de paneles + red, inversión de $11 millones, 25 años). Tasa de política del BanRep: 12,25 %.</p>
    </article>
  );
}
