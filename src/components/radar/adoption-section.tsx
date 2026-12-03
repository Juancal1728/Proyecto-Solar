"use client";

import { useState } from "react";
import { homeScenarios, simulateHome } from "@/data/home-energy.data";

const money = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 1 });

const nudges = [
  {
    concept: "Sesgo hacia el presente",
    case: "El caso del gimnasio",
    fact: "Muchos se inscriben con cuota fija y terminan pagando más que si pagaran por visita (DellaVigna y Malmendier, 2006). Con los paneles pasa igual: el costo es hoy y el ahorro llega en años.",
    app: "Cuota descontada de la factura, aire en horas de sol por defecto y una meta mensual.",
  },
  {
    concept: "Efecto dotación",
    case: "“Lo mío vale más”",
    fact: "Quien vende cree que lo suyo vale más; con las tazas, cerca del doble (Kahneman, Knetsch y Thaler, 1990). Un hogar que valora su kWh al precio de la factura se frustra con el pago real.",
    app: "Una escalera de precios antes de instalar.",
  },
  {
    concept: "Normas sociales",
    case: "Hacer lo que hace el vecino",
    fact: "Comparar el consumo con el de los vecinos lo redujo cerca de 2 % (Allcott, 2011), y en California cada instalación cercana subió la probabilidad de que otro instale (Bollinger y Gillingham, 2012).",
    app: "Familias de la cuadra que ya generan y proyectos verificados para visitar.",
  },
];

const ladder = [
  { l: "Compras a la red", v: 850, note: "supuesto del simulador" },
  { l: "Bolsa XM, oct. 2026", v: 615.5, note: "volátil" },
  { l: "Contratos XM, oct. 2026", v: 335.6, note: "lo que pagan los comercializadores" },
  { l: "Tu excedente hoy", v: 330, note: "supuesto del simulador" },
] as const;

const flywheel = ["Más hogares inscritos", "Más excedente en bloque", "Más poder frente al monopolio", "Mejor pago y prueba social"];

export function AdoptionSection() {
  const [homes, setHomes] = useState(500);
  const r = simulateHome(homeScenarios[1], "afternoon");
  const kwh = r.monthly.exported * homes;
  const credit = r.exportCredit * homes;
  const dots = 120;
  const lit = Math.max(1, Math.round((homes / 5000) * dots));

  return (
    <div className="adopt">
      <p className="mono-label">Por qué la gente no adopta</p>
      <h3 className="hub-heading adopt-title">Tres sesgos frenan la adopción y un mercado pequeño los empeora</h3>
      <p className="adopt-lead">Calcular el ahorro no basta: las familias deciden con sesgos. La app los usa a su favor.</p>

      <div className="grid gap-4 md:grid-cols-3">
        {nudges.map(({ concept, case: kase, fact, app }) => (
          <article key={concept} className="nudge-card">
            <p className="concept-tag">{concept}</p>
            <h4>{kase}</h4>
            <p>{fact}</p>
            {concept === "Efecto dotación" && (
              <ul className="ladder" aria-label="Escalera de precios en COP por kWh">
                {ladder.map(({ l, v, note }) => (
                  <li key={l} title={note}><span>{l}</span><i style={{ width: `${(v / 850) * 100}%` }} data-hl={v < 340} /><b>{num.format(v)}</b></li>
                ))}
              </ul>
            )}
            <p className="nudge-app"><b>En la app</b>{app}</p>
          </article>
        ))}
      </div>

      <div className="scale-panel">
        <div className="scale-copy">
          <p className="mono-label">Sin masa crítica no hay mercado</p>
          <h4>Un hogar solo no negocia. Mil sí.</h4>
          <p>Seis agentes concentran el 72 % de la capacidad de generación. Un hogar con {num.format(r.monthly.exported)} kWh de excedente al mes no discute precio; un grupo, sí. Es un efecto de red: entrar vale más con cada familia que ya está.</p>
          <p className="scale-bloc"><b>En bloque:</b> el Hub junta los excedentes y los ofrece como un solo contrato a un comercializador, con el precio de contratos como referencia (cerca de $336/kWh en octubre de 2026, XM). El hogar recibe casi lo mismo que un generador grande y se protege de la bolsa, que llegó a $946,6 en agosto.</p>
          <ol className="flywheel">
            {flywheel.map((t, i) => (<li key={t}><i aria-hidden="true">{i + 1}</i><b>{t}</b></li>))}
          </ol>
        </div>
        <div className="scale-tool">
          <label htmlFor="adopt-homes">Hogares inscritos en el Hub</label>
          <strong>{num.format(homes)}</strong>
          <input id="adopt-homes" type="range" min={50} max={5000} step={50} value={homes} onChange={(e) => setHomes(Number(e.target.value))} />
          <div className="dot-grid" aria-hidden="true">
            {Array.from({ length: dots }, (_, i) => <span key={i} data-on={i < lit} />)}
          </div>
          <dl>
            <div><dt>Excedente conjunto al mes</dt><dd>{num.format(kwh / 1000)} MWh</dd></div>
            <div><dt>Pago conjunto por excedentes</dt><dd>{money.format(credit)}</dd></div>
          </dl>
          <p>Ilustración: el hogar tipo del simulador repetido en cada vivienda. Agregar excedentes depende de la regulación vigente.</p>
        </div>
      </div>
    </div>
  );
}
