"use client";

import { useState } from "react";

const rates = [8, 12.25] as const;
const yearlySavings = 4_800_000;
const years = 25;
const format = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 2 });

function presentValue(percent: number) {
  const rate = percent / 100;
  return yearlySavings * (1 - (1 + rate) ** -years) / rate;
}

export function SavingsCalculator() {
  const [rate, setRate] = useState<(typeof rates)[number]>(8);
  const value = presentValue(rate);
  const difference = (1 - presentValue(12.25) / presentValue(8)) * 100;

  return (
    <div className="calculator">
      <h3>Valor presente del ahorro</h3>
      <p>Escenario ilustrativo. Ahorro de $4,8 millones COP al año, al cierre de cada año, durante 25 años.</p>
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
      </output>
      <p className="calculator-note">Al subir la tasa del 8 % al 12,25 %, el valor presente cae {format.format(Math.round(difference * 10) / 10)} %. La tasa de política sirve como referencia del escenario. El hogar debe usar su propio costo de oportunidad.</p>
    </div>
  );
}
