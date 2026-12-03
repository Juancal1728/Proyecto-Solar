"use client";

import { useState } from "react";
import { homeScenarios, simulateHome } from "@/data/home-energy.data";

const money = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 1 });

const nudges = [
  {
    concept: "Sesgo hacia el presente",
    case: "El caso del gimnasio",
    fact: "Quien se inscribe al gimnasio compra la promesa de ir. Con la cuota fija, muchos terminan pagando más que si pagaran cada visita (DellaVigna y Malmendier, 2006).",
    link: "Con los paneles pasa igual: el costo se paga hoy y el ahorro llega durante años, así que se posterga.",
    app: "La app convierte el pago en una cuota que baja de la factura, activa la climatización en horas de sol por defecto y muestra una meta mensual.",
  },
  {
    concept: "Efecto dotación",
    case: "“Lo mío vale más”",
    fact: "Quien vende suele pedir más de lo que quien compra está dispuesto a pagar; en el experimento clásico de las tazas, cerca del doble (Kahneman, Knetsch y Thaler, 1990).",
    link: "Un hogar que cree que su kWh vale lo que paga en la factura se frustra cuando le reconocen mucho menos y abandona.",
    app: "Antes de instalar, la app fija expectativas con una escalera de precios: lo que pagas, lo que vale la energía en bolsa y lo que sí se paga por contrato.",
  },
  {
    concept: "Normas sociales",
    case: "Hacer lo que hace el vecino",
    fact: "Comparar el consumo con el de los vecinos redujo el gasto de energía cerca de 2 % (Allcott, 2011), y en California cada instalación cercana aumentó la probabilidad de que otro vecino instale (Bollinger y Gillingham, 2012).",
    link: "En el barrio, ver techos solares ya funcionando baja la incertidumbre y el miedo a ser el primero.",
    app: "La app muestra cuántas familias de la cuadra ya generan y deja visitar proyectos verificados.",
  },
];

const ladder = [
  { l: "Compras a la red", v: 850, note: "supuesto del simulador" },
  { l: "Bolsa XM, oct. 2026", v: 615.5, note: "volátil" },
  { l: "Contratos XM, oct. 2026", v: 335.6, note: "lo que pagan los comercializadores" },
  { l: "Tu excedente hoy", v: 330, note: "supuesto del simulador" },
] as const;

const flywheel = [
  { n: "01", t: "Más hogares inscritos", d: "Cada familia que entra vuelve más creíble la promesa de ahorro." },
  { n: "02", t: "Más excedente en bloque", d: "Muchos excedentes pequeños, sumados, se vuelven una oferta que sí se puede negociar." },
  { n: "03", t: "Más poder frente al monopolio", d: "El grupo negocia precio y acceso con comercializadores en vez de aceptar lo que ofrece cada uno." },
  { n: "04", t: "Más ahorro y prueba social", d: "Mejor pago y vecinos que ya lo hacen atraen a los siguientes hogares." },
];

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
      <p className="adopt-lead">Una app que solo calcula ahorros no basta: las familias deciden con sesgos. El Hub puede diseñar la app con esas prácticas de economía del comportamiento.</p>

      <div className="grid gap-4 md:grid-cols-3">
        {nudges.map(({ concept, case: kase, fact, link, app }) => (
          <article key={concept} className="nudge-card">
            <p className="concept-tag">{concept}</p>
            <h4>{kase}</h4>
            <p>{fact}</p>
            <p>{link}</p>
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
          <p>Seis agentes concentran el 72 % de la capacidad de generación del país. Un hogar que vende {num.format(r.monthly.exported)} kWh al mes no tiene cómo discutir precio; un grupo organizado, sí. Es un efecto de red: el valor de entrar crece con cada familia que ya está.</p>
          <p className="scale-bloc"><b>Cómo se propone en bloque.</b> El Hub junta los excedentes y los ofrece como un solo contrato a un comercializador. El precio de referencia es el de los contratos del mercado, cerca de $336/kWh en octubre de 2026 (XM). Así el hogar recibe casi lo mismo que los generadores grandes y queda protegido de la volatilidad de la bolsa, que llegó a $946,6 en agosto.</p>
          <ol className="flywheel">
            {flywheel.map(({ n, t, d }) => (
              <li key={n}><i aria-hidden="true">{n}</i><div><b>{t}</b><span>{d}</span></div></li>
            ))}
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
          <p>Ilustración con el hogar tipo del simulador (paneles + red, aire de 11 a 16 h) repetido en cada vivienda. Agregar excedentes depende de la regulación vigente; es un escenario por explorar, no una promesa.</p>
        </div>
      </div>
    </div>
  );
}
