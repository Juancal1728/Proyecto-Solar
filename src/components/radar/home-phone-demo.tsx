"use client";

import Image from "next/image";
import { useState } from "react";
import {
  deviceEnergy, homeAssumptions, homeDevices, homeScenarios, simulateHome,
  type CoolingSchedule, type HomeDeviceId, type HomeScenario,
} from "@/data/home-energy.data";

const money = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 2 });
const dec = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 1 });
const periods = [{ id: "dia", label: "Hoy", k: 1 }, { id: "sem", label: "Semana", k: 7 }, { id: "mes", label: "Mes", k: 30 }] as const;
const ringColors = ["#deeb93", "#8fd14f", "#58a700", "#c9c9bd", "#3f7f00"];
const tabs = [
  { id: "casa", label: "Mi casa", d: "M3 11 12 3l9 8v10h-6v-6H9v6H3z" },
  { id: "consumo", label: "Consumo", d: "M4 20V10M10 20V4M16 20v-8M22 20H2" },
  { id: "mercado", label: "Mercado", d: "M3 17l6-6 4 4 8-8M15 7h6v6" },
] as const;
type Tab = (typeof tabs)[number]["id"];

export function HomePhoneDemo() {
  const [tab, setTab] = useState<Tab>("casa");
  const [scenarioId, setScenarioId] = useState<HomeScenario["id"]>("solar");
  const [deviceId, setDeviceId] = useState<HomeDeviceId>("panels");
  const [hour, setHour] = useState(12);
  const [cooling, setCooling] = useState<CoolingSchedule>("evening");
  const [unit, setUnit] = useState<"kwh" | "cop">("cop");
  const [period, setPeriod] = useState<(typeof periods)[number]["id"]>("dia");

  const scenario = homeScenarios.find(({ id }) => id === scenarioId) ?? homeScenarios[1];
  const device = homeDevices.find(({ id }) => id === deviceId) ?? homeDevices[0];
  const r = simulateHome(scenario, cooling);
  const flow = r.hours[hour];
  const days = homeAssumptions.billingDays;
  const dailyNet = r.netBill / days;
  const dailyGrid = r.withoutSolar / days;
  const dailyExportKwh = r.monthly.exported / days;
  const dailyCredit = r.exportCredit / days;
  const maxKwh = Math.max(...r.hours.map((h) => Math.max(h.demand, h.generated)), 0.1);
  const maxExport = Math.max(...r.hours.map((h) => h.exported), 0.1);
  const night = hour < 6 || hour >= 18;
  const deviceNow = device.id === "panels" ? flow.generated : deviceEnergy(device.id, hour, cooling);
  const appliances = homeDevices.filter((d) => d.id !== "panels").map((d) => {
    const kwh = r.hours.reduce((t, h) => t + deviceEnergy(d.id, h.hour, cooling), 0);
    return { ...d, kwh, cost: kwh * homeAssumptions.importPrice };
  });
  const totalApp = Math.max(appliances.reduce((t, a) => t + a.kwh, 0), 0.1);
  const pk = periods.find((x) => x.id === period)?.k ?? 1;
  let acc = 0;
  const cum = r.hours.map((h) => (acc += h.exported * homeAssumptions.exportValue));
  const cumMax = Math.max(acc, 1);
  const pts = cum.map((v, i) => [(i / 23) * 240, 84 - (v / cumMax) * 76] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L240 90 L0 90 Z`;
  const [cx, cy] = pts[hour];
  let off = 0;

  return (
    <div className="phone-demo">
      <div className="phone-stage">
        <div className="phone" role="group" aria-label="Maqueta de una aplicación móvil para el hogar">
          <span className="phone-island" aria-hidden="true" />
          <div className="phone-status" aria-hidden="true"><span>9:41</span><span>●●● 5G</span></div>
          <div className="phone-screen" aria-live="polite">
            <header className="app-head">
              <span className="app-avatar" aria-hidden="true">R</span>
              <div><small>Casa de ejemplo · Cali</small><strong>Hola, Familia Rojas</strong></div>
              <span className="app-chip"><i aria-hidden="true" />{scenario.solar ? "En vivo" : "Solo red"}</span>
            </header>

            {tab === "casa" && (
              <div className="app-pane">
                <section className="g-card app-hero">
                  <p className="app-kicker">Hoy ahorras</p>
                  <p className="app-big">{money.format(Math.max(0, dailyGrid - dailyNet))}</p>
                  <p className="app-sub"><b className="app-pill">{scenario.label}</b> {num.format(flow.generated)} kWh generando a las {hour}:00</p>
                </section>
                <div className="g-card app-twin" data-night={night}>
                  <Image src="/solar-home-model.webp" alt="Gemelo digital de la vivienda con techo solar" fill sizes="320px" />
                  {homeDevices.map(({ id, label, x, y }, i) => (
                    <button key={id} type="button" className="app-hot" aria-label={label} aria-pressed={device.id === id} style={{ left: `${x}%`, top: `${y}%` }} onClick={() => setDeviceId(id)}>{i + 1}</button>
                  ))}
                  <span className="app-twin-tag">{night ? "Noche" : "Día"} · {hour}:00</span>
                </div>
                <label className="app-slider">
                  <span>Mueve la hora del día</span>
                  <input type="range" min={0} max={23} value={hour} onChange={(e) => setHour(Number(e.target.value))} aria-label="Hora del día" />
                </label>
                <div className="app-tiles" role="group" aria-label="Aparatos de la casa">
                  {homeDevices.map((d, i) => {
                    const kwh = d.id === "panels" ? flow.generated : deviceEnergy(d.id, hour, cooling);
                    return (
                      <button key={d.id} type="button" className="g-card app-tile" aria-pressed={device.id === d.id} onClick={() => setDeviceId(d.id)}>
                        <small>{i + 1}</small><b>{d.label}</b><span>{num.format(kwh)} kWh</span>
                      </button>
                    );
                  })}
                </div>
                <div className="g-card app-card">
                  <div><b>{device.label}</b><span>{num.format(deviceNow)} kWh</span></div>
                  <p>{device.detail}</p>
                </div>
                <dl className="app-flow">
                  <div className="g-card"><dt>Genera</dt><dd>{num.format(flow.generated)}</dd></div>
                  <div className="g-card"><dt>Consume</dt><dd>{num.format(flow.demand)}</dd></div>
                  <div className="g-card"><dt>Compras</dt><dd>{num.format(flow.bought)}</dd></div>
                  <div className="g-card"><dt>Vendes</dt><dd className="app-up">{num.format(flow.exported)}</dd></div>
                </dl>
              </div>
            )}

            {tab === "consumo" && (
              <div className="app-pane">
                <div className="app-seg" role="group" aria-label="Unidad">
                  <button type="button" aria-pressed={unit === "cop"} onClick={() => setUnit("cop")}>Pesos</button>
                  <button type="button" aria-pressed={unit === "kwh"} onClick={() => setUnit("kwh")}>kWh</button>
                </div>
                <section className="g-card app-ring-card">
                  <svg className="app-ring" viewBox="0 0 100 100" role="img" aria-label="Reparto del consumo por aparato">
                    <circle cx="50" cy="50" r="38" pathLength="100" className="ring-bg" />
                    {appliances.map((a, i) => {
                      const share = (a.kwh / totalApp) * 100;
                      const seg = <circle key={a.id} cx="50" cy="50" r="38" pathLength="100" className="ring-seg" stroke={ringColors[i % ringColors.length]} strokeDasharray={`${Math.max(share - 1.2, 0.1)} ${100 - Math.max(share - 1.2, 0.1)}`} strokeDashoffset={-off} />;
                      off += share;
                      return seg;
                    })}
                  </svg>
                  <div className="app-ring-center">
                    <small>Gastas hoy</small>
                    <b>{unit === "cop" ? money.format(Math.max(0, dailyNet)) : `${num.format(r.monthly.bought / days)} kWh`}</b>
                    <span>Sin paneles {money.format(dailyGrid)}</span>
                  </div>
                </section>
                <div className="g-card app-bars" role="group" aria-label="Consumo y generación por hora. Toca una barra.">
                  {r.hours.map((h) => (
                    <button key={h.hour} type="button" aria-label={`${h.hour}:00`} aria-pressed={h.hour === hour} onClick={() => setHour(h.hour)}>
                      <i className="gen" style={{ height: `${(h.generated / maxKwh) * 100}%` }} />
                      <i className="dem" style={{ height: `${(h.demand / maxKwh) * 100}%` }} />
                    </button>
                  ))}
                </div>
                <p className="app-legend"><i className="gen" /> Generas <i className="dem" /> Consumes · {hour}:00 → {num.format(flow.demand)} kWh</p>
                <ul className="app-list">
                  {appliances.map((a, i) => (
                    <li key={a.id} className="g-card">
                      <i style={{ background: ringColors[i % ringColors.length] }} aria-hidden="true" />
                      <span>{a.label}<small>{Math.round((a.kwh / totalApp) * 100)} %</small></span>
                      <b>{unit === "cop" ? `${money.format(a.cost)}/día` : `${num.format(a.kwh)} kWh`}</b>
                    </li>
                  ))}
                </ul>
                <div className="app-seg" role="group" aria-label="Horario del aire acondicionado">
                  <button type="button" aria-pressed={cooling === "afternoon"} onClick={() => setCooling("afternoon")}>Aire 11–16 h</button>
                  <button type="button" aria-pressed={cooling === "evening"} onClick={() => setCooling("evening")}>Aire 18–23 h</button>
                </div>
                <p className="app-tip">{cooling === "afternoon" ? "Usas tu propia energía solar: el consumo de red baja." : "De noche compras a la red: prueba mover el aire a las horas de sol."}</p>
              </div>
            )}

            {tab === "mercado" && (
              <div className="app-pane">
                <section className="g-card app-hero">
                  <p className="app-kicker">Vendes · {periods.find((x) => x.id === period)?.label.toLowerCase()}</p>
                  <p className="app-big app-up">+{money.format(dailyCredit * pk)}</p>
                  <p className="app-sub">{num.format(dailyExportKwh * pk)} kWh a {money.format(homeAssumptions.exportValue)}/kWh</p>
                  {!scenario.solar ? (
                    <p className="app-empty">Con solo red no generas excedentes. <button type="button" className="app-cta" onClick={() => setScenarioId("solar")}>Ver con paneles</button></p>
                  ) : (
                    <svg className="app-area" viewBox="0 0 240 90" preserveAspectRatio="none" role="img" aria-label="Ingreso acumulado por excedentes durante el día">
                      <defs><linearGradient id="app-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#deeb93" stopOpacity=".5" /><stop offset="1" stopColor="#deeb93" stopOpacity="0" /></linearGradient></defs>
                      <path d={area} fill="url(#app-fill)" />
                      <path d={line} fill="none" stroke="#deeb93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                      <circle cx={cx} cy={cy} r="3.2" fill="#fff" stroke="#deeb93" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                    </svg>
                  )}
                  <div className="app-periods" role="group" aria-label="Periodo">
                    {periods.map((x) => <button key={x.id} type="button" aria-pressed={period === x.id} onClick={() => setPeriod(x.id)}>{x.label}</button>)}
                  </div>
                </section>
                <ul className="app-ticker g-card">
                  <li><span>Compra a la red</span><b>{money.format(homeAssumptions.importPrice)}</b></li>
                  <li><span>Pago por excedente (≈ contratos)</span><b className="app-up">{money.format(homeAssumptions.exportValue)}</b></li>
                  <li><span>Contratos XM · oct. 2026</span><b>$335,6</b></li>
                  <li><span>Bolsa XM · oct. 2026</span><b>$615,5</b></li>
                </ul>
                <p className="app-tip">Al mes: {money.format(r.exportCredit)} por excedentes. {scenarioId === "battery" ? "La batería cubre parte de la noche y vendes menos." : "Guardar energía de día reduce lo que compras de noche."}</p>
                <div className="app-fab" role="group" aria-label="Destino del excedente">
                  <button type="button" aria-pressed={scenarioId === "solar"} onClick={() => setScenarioId("solar")}>Vender a la red</button>
                  <button type="button" aria-pressed={scenarioId === "battery"} onClick={() => setScenarioId("battery")}>Guardar en batería</button>
                </div>
              </div>
            )}
          </div>
          <nav className="app-tabs" aria-label="Secciones de la app">
            {tabs.map(({ id, label, d }) => (
              <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)}>
                <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>
        <p className="phone-caption">Maqueta interactiva: mueve la hora, toca los aparatos y cambia de pestaña.</p>
      </div>

      <div className="phone-side">
        <p className="mono-label">Piloto de la app · Cali</p>
        <h4>Que cada familia vea, venda y decida</h4>
        <ul className="phone-why">
          <li><i aria-hidden="true">01</i><b>Ver</b><span>Un gemelo digital de la casa muestra qué aparato gasta y cuándo, hora por hora.</span></li>
          <li><i aria-hidden="true">02</i><b>Vender</b><span>La familia ve cuánto excedente entrega y cuánto le pagan, como un precio de mercado.</span></li>
          <li><i aria-hidden="true">03</i><b>Decidir</b><span>Mover el aire a las horas de sol o guardar energía cambia la factura, y la app lo muestra al instante.</span></li>
        </ul>

        <fieldset className="home-scenarios">
          <legend>Compara instalaciones</legend>
          {homeScenarios.map(({ id, label }) => (
            <label key={id}>
              <input type="radio" name="home-scenario" value={id} checked={scenario.id === id} onChange={() => setScenarioId(id)} />
              {label}
            </label>
          ))}
        </fieldset>
        <div className="home-live-results" aria-live="polite">
          <p className="home-result-label">Ahorro estimado frente a solo red</p>
          <p className="home-savings">{money.format(r.monthlySavings)} <small>COP al mes</small></p>
          <dl className="home-bill">
            <div><dt>Factura solo con la red</dt><dd>{money.format(r.withoutSolar)}</dd></div>
            <div><dt>Energía comprada ({dec.format(r.monthly.bought)} kWh)</dt><dd>{money.format(r.billedImports)}</dd></div>
            <div><dt>Excedentes vendidos ({dec.format(r.monthly.exported)} kWh)</dt><dd>{money.format(r.exportCredit)}</dd></div>
            <div className="home-total"><dt>Factura neta modelada</dt><dd>{money.format(r.netBill)}</dd></div>
          </dl>
          {scenario.solar && <dl className="home-investment">
            <div><dt>Inversión supuesta</dt><dd>{money.format(scenario.equipmentCost)}</dd></div>
            {r.paybackYears !== null && <div><dt>Recuperación simple</dt><dd>{dec.format(r.paybackYears)} años</dd></div>}
            <div><dt>Consumo cubierto con energía solar</dt><dd>{dec.format(r.solarCoverage * 100)} %</dd></div>
          </dl>}
        </div>
        <details className="home-assumptions">
          <summary>Supuestos del cálculo</summary>
          <p>Un perfil horario que se repite durante {days} días. Compra a {money.format(homeAssumptions.importPrice)} COP/kWh y pago ilustrativo por excedentes a {money.format(homeAssumptions.exportValue)} COP/kWh, cercano al precio promedio de los contratos del mercado regulado en octubre de 2026 (335,6 COP/kWh según XM). Paneles de {dec.format(homeAssumptions.solarCapacity)} kWp, batería de {homeAssumptions.batteryCapacity} kWh y eficiencia de {Math.round(homeAssumptions.batteryEfficiency * 100)} %. El precio de bolsa ($615,5/kWh) es el dato publicado por XM para octubre de 2026 y no es lo que recibe un hogar.</p>
          <p>La liquidación real depende de la tarifa, el comercializador y las reglas de excedentes aplicables. La recuperación simple excluye financiación, mantenimiento y reemplazos. Pantallas ilustrativas: no es una app publicada.</p>
        </details>
      </div>
    </div>
  );
}
