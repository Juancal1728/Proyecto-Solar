"use client";

import { useState } from "react";

const rates = [8, 12.25] as const;
const yearlySavings = 4_800_000;
const years = 25;
const initialCost = 44_000_000;
const format = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 2 });

function presentValue(percent: number) {
  const rate = percent / 100;
  return yearlySavings * (1 - (1 + rate) ** -years) / rate;
}

export function SavingsCalculator() {
  const [rate, setRate] = useState<(typeof rates)[number]>(8);
  const value = presentValue(rate);
  const netValue = value - initialCost;

  return (
    <div className="calculator">
      <h3>Valor presente del ahorro</h3>
      <p>Escenario ilustrativo con una inversión inicial de $44 millones COP y un ahorro neto anual de $4,8 millones al cierre de cada año durante 25 años.</p>
      <fieldset>
        <legend>Tasa de descuento</legend>
        {rates.map((option) => (
          <button key={option} type="button" aria-pressed={rate === option} onClick={() => setRate(option)}>
            {format.format(option)} %
          </button>
        ))}
      </fieldset>
      <output aria-live="polite">
        ${format.format(Math.round(value / 100_000) / 10)} <small>millones COP</small>
        <span className="calculator-result">
          Valor presente neto: {netValue >= 0 ? "+" : "−"}${format.format(Math.round(Math.abs(netValue) / 100_000) / 10)} millones COP
        </span>
      </output>
      <p className="calculator-note">Cifras ilustrativas con supuestos del equipo, no una cotización real. El valor presente neto resta la inversión inicial. El 12,25 % es la tasa de política monetaria; el crédito de un hogar suele costar más.</p>
    </div>
  );
}
