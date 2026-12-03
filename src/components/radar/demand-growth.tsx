"use client";

import { useState } from "react";
import { SupplyDemand } from "./concept-charts";
import { SourceNote } from "@/components/ui/source-note";
import { sources } from "@/data/radar.data";
import { SectionHeading } from "@/components/ui/section-heading";
import { homeAssumptions, homeScenarios, simulateHome } from "@/data/home-energy.data";

const int = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });
const money = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

const stats = [
  { n: "+6,75 %", t: "Demanda de energía", d: "En agosto de 2026 el país consumió 7.696,8 GWh, más que un año antes (XM)." , src: [{ name: "XM · demanda de agosto de 2026", href: sources.xmDemandAug }] },
  { n: "39.784", t: "Carros eléctricos nuevos", d: "Matriculados de enero a septiembre de 2026. En septiembre hubo 5.895, un récord (RUNT)." , src: [{ name: "Fenalco (RUNT)", href: sources.fenalcoEv }, { name: "Forbes · septiembre", href: sources.evSept }] },
  { n: "1 de 2", t: "Vehículos nuevos", d: "En agosto, la mitad de los carros nuevos fue híbrido o eléctrico (Fenalco, con datos del RUNT)." , src: [{ name: "Fenalco (RUNT)", href: sources.fenalcoEv }] },
  { n: "7.669 GWh", t: "Brecha de energía firme", d: "Lo máximo que podría faltar en el verano 2026-2027 entre energía disponible y demanda (XM)." , src: [{ name: "Portafolio · XM", href: sources.firmGap }] },
];

const drivers = [
  { tag: "Movilidad", title: "Carros que se cargan en casa", body: "La UPME ya suma la movilidad eléctrica aparte en su proyección, porque no cabe en el crecimiento histórico de 2,52 % anual.", src: [{ name: "UPME · proyección de demanda", href: sources.upmeDemand }] },
  { tag: "Digital", title: "Datos, nube e internet", body: "Los centros de datos son grandes consumidores nuevos. Las conexiones satelitales llegaron a 56.793 en 2024, 119,2 % más que un año antes (CRC), y cada antena necesita electricidad.", src: [{ name: "Intelligent CIO (CRC)", href: sources.satSandbox }, { name: "UPME", href: sources.upmeDemand }] },
  { tag: "Calor y confort", title: "Más aire acondicionado", body: "En agosto, con anomalías de hasta 2 °C en el Caribe, el consumo de hogares y pequeños negocios creció 9,42 % (XM). Es el aparato que más pesa en la casa del simulador y coincide con las horas de sol.", src: [{ name: "Valor&Negocios (XM)", href: sources.heatDemand }] },
];

const CAR_KWH = 150; // supuesto del equipo: ~1.000 km al mes a 15 kWh por 100 km

export function DemandGrowth() {
  const [car, setCar] = useState(true);
  const [when, setWhen] = useState<"night" | "day">("night");
  const { importPrice, exportValue } = homeAssumptions;
  const base = simulateHome(homeScenarios[1], "evening");
  const m = base.monthly;

  const carKwh = car ? CAR_KWH : 0;
  const absorbed = when === "day" ? Math.min(carKwh, m.exported) : 0;
  const demand = m.demand + carKwh;
  const bought = m.bought + (carKwh - absorbed);
  const exported = m.exported - absorbed;
  const bill = bought * importPrice - exported * exportValue;
  const solarShare = Math.round(((demand - bought) / demand) * 100);
  const carCost = car ? (carKwh - absorbed) * importPrice + absorbed * exportValue : 0;
  const rows = [
    { label: "Consumo de la casa", value: demand, tone: "#f6f5ef" },
    { label: "Se compra a la red", value: bought, tone: "#8a8a7d" },
    { label: "Sale al mercado", value: exported, tone: "#3f7f00" },
  ];
  const max = 500;

  return (
    <section className="shell section chapter" id="demanda" tabIndex={-1}>
      <SectionHeading chapterId="demanda" label="Demanda que crece" title="Cada año se necesita más energía, y la oferta no corre igual">
        Carros eléctricos, aire acondicionado y consumo digital suben la demanda. Si la oferta firme no la alcanza, la bolsa se encarece.
      </SectionHeading>

      <ul className="dem-stats">
        {stats.map(({ n, t, d, src }) => (
          <li key={t}><b>{n}</b><strong>{t}</strong><span>{d}</span><SourceNote items={src} /></li>
        ))}
      </ul>

      <div className="dem-drivers">
        {drivers.map(({ tag, title, body, src }) => (
          <article key={title}>
            <p className="mono-label">{tag}</p>
            <h3>{title}</h3>
            <p>{body}</p>
            <SourceNote items={src} />
          </article>
        ))}
      </div>

      <div className="dem-eq">
        <div className="dem-eq-head">
          <p className="mono-label">La ecuación de una casa</p>
          <h3>Qué pasa cuando llega el carro eléctrico</h3>
        </div>
        <div className="dem-controls">
          <div className="app-seg" role="group" aria-label="Carro eléctrico">
            <button type="button" aria-pressed={!car} onClick={() => setCar(false)}>Sin carro</button>
            <button type="button" aria-pressed={car} onClick={() => setCar(true)}>Con carro eléctrico</button>
          </div>
          <div className={`app-seg${car ? "" : " is-off"}`} role="group" aria-label="Cuándo se carga">
            <button type="button" disabled={!car} aria-pressed={when === "night"} onClick={() => setWhen("night")}>Carga de noche</button>
            <button type="button" disabled={!car} aria-pressed={when === "day"} onClick={() => setWhen("day")}>Carga con sol</button>
          </div>
        </div>

        <div className="dem-bars">
          {rows.map(({ label, value, tone }) => (
            <div key={label}>
              <span>{label}</span>
              <i><u style={{ width: `${Math.min(100, (value / max) * 100)}%`, background: tone }} /></i>
              <b>{int.format(value)} kWh</b>
            </div>
          ))}
        </div>

        <dl className="dem-out">
          <div><dt>Cubierto por el techo</dt><dd>{solarShare} %</dd></div>
          <div><dt>Factura neta del mes</dt><dd>{money.format(bill)}</dd></div>
          <div><dt>Costo de cargar el carro</dt><dd>{car ? money.format(carCost) : "—"}</dd></div>
        </dl>
        <p className="dem-note">
          Supuestos del equipo: un carro usa {CAR_KWH} kWh al mes, la energía comprada cuesta ${importPrice} y la que sale se paga a ${exportValue}. Cargar con sol usa el excedente que de otra forma se vendería barato.
        </p>
      </div>

      <div className="cc-solo"><SupplyDemand /></div>

      <div className="dem-concepts">
        <article>
          <p className="mono-label">Micro · Bienes complementarios</p>
          <h4>El carro eléctrico y el panel se potencian</h4>
          <p>Cuanto más se usa uno, más valor tiene el otro: un carro que se carga con sol evita comprar energía cara. Además, la demanda de electricidad se desplaza a la derecha, y con una oferta firme limitada el precio sube.</p>
        </article>
        <article>
          <p className="mono-label">Macro · Crecimiento y electrificación</p>
          <h4>Más ingreso y más aparatos eléctricos, más energía</h4>
          <p>Cuando la economía crece y se electrifican el transporte y el consumo digital, la demanda total sube. Por eso la UPME proyecta un crecimiento base de 2,52 % anual y suma la movilidad eléctrica aparte.</p>
          <SourceNote items={[{ name: "UPME · proyección de demanda", href: sources.upmeDemand }]} />
        </article>
      </div>

      <div className="dem-hub">
        <p><b>Para ser honestos:</b> los {int.format(39784)} carros nuevos de este año suman unos {int.format((39784 * CAR_KWH) / 1_000_000)} GWh al mes, cerca de 0,1 % de la demanda nacional (cálculo propio). Hoy pesan poco en el sistema, pero pesan mucho en cada casa y se triplicaron frente a 2025.</p>
        <p><b>Para el Hub:</b> la app puede programar la carga del carro en las horas de sol y mostrar cuánto se ahorra la familia. Y si se va la luz, puede mantener encendido lo esencial, incluido el internet.</p>
      </div>
    </section>
  );
}
