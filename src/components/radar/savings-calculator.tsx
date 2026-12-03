"use client";

import { useState } from "react";

const yearlySavings = 4_800_000;
const years = 25;
const initialCost = 44_000_000;
const format = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 2 });
const presets = [8, 12.25];

function presentValue(percent: number) {
  const rate = percent / 100;
  return (yearlySavings * (1 - (1 + rate) ** -years)) / rate;
}

const millions = (n: number) => format.format(Math.round(n / 100_000) / 10);

export function SavingsCalculator() {
  const [rate, setRate] = useState(8);
  const value = presentValue(rate);
  const net = value - initialCost;
  const max = presentValue(5);
  const creates = net >= 0;

  return (
    <div className="calculator">
      <p className="mono-label">Simulador · valor presente</p>
      <h3>Valor presente del ahorro</h3>
      <p className="calc-lead">Inversión de $44 millones COP y ahorro neto de $4,8 millones al año durante 25 años. Mueve la tasa y mira cuándo el proyecto deja de valer la pena.</p>

      <div className="calc-rate">
        <label htmlFor="rate-slider">Tasa de descuento</label>
        <strong>{format.format(rate)} %</strong>
      </div>
      <input id="rate-slider" className="calc-slider" type="range" min={5} max={16} step={0.25} value={rate} onChange={(e) => setRate(Number(e.target.value))} aria-describedby="rate-result" />
      <div className="calc-presets" role="group" aria-label="Tasas de referencia">
        {presets.map((p) => (
          <button key={p} type="button" aria-pressed={rate === p} onClick={() => setRate(p)}>
            {p === 8 ? "8 % · escenario base" : "12,25 % · tasa BanRep"}
          </button>
        ))}
      </div>

      <div className="calc-bar" aria-hidden="true">
        <span className="calc-bar-fill" style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
        <span className="calc-bar-cost" style={{ left: `${(initialCost / max) * 100}%` }}><i>Inversión $44 M</i></span>
      </div>

      <output id="rate-result" aria-live="polite">
        ${millions(value)} <small>millones COP hoy</small>
      </output>
      <p className={`calc-verdict ${creates ? "is-up" : "is-down"}`}>
        {creates ? "Crea valor" : "Destruye valor"} · VPN {creates ? "+" : "−"}${millions(Math.abs(net))} millones COP
      </p>
      <p className="calculator-note">Cifras ilustrativas con supuestos del equipo, no una cotización real. El valor presente neto resta la inversión inicial. El 12,25 % es la tasa de política monetaria; el crédito de un hogar suele costar más.</p>
    </div>
  );
}
