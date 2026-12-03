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
  const maxApp = Math.max(...appliances.map((a) => a.kwh), 0.1);

  return (
    <div className="phone-demo">
      <div className="phone-stage">
        <div className="phone" role="group" aria-label="Maqueta de una aplicación móvil para el hogar">
          <span className="phone-island" aria-hidden="true" />
          <div className="phone-status" aria-hidden="true"><span>9:41</span><span>●●● 5G</span></div>
          <div className="phone-screen" aria-live="polite">
            <header className="app-head">
              <div><small>Casa de ejemplo · Cali</small><strong>Hola, Familia Rojas</strong></div>
              <span className="app-chip">{scenario.label}</span>
            </header>

            {tab === "casa" && (
              <div className="app-pane">
                <p className="app-kicker">Hoy ahorras</p>
                <p className="app-big">{money.format(Math.max(0, dailyGrid - dailyNet))}</p>
                <div className="app-twin" data-night={night}>
                  <Image src="/solar-home-model.webp" alt="Gemelo digital de la vivienda con techo solar" fill sizes="320px" />
                  {homeDevices.map(({ id, label, x, y }, i) => (
                    <button key={id} type="button" className="app-hot" aria-label={label} aria-pressed={device.id === id} style={{ left: `${x}%`, top: `${y}%` }} onClick={() => setDeviceId(id)}>{i + 1}</button>
                  ))}
                </div>
                <div className="app-seg" role="group" aria-label="Hora del día">
                  <button type="button" aria-pressed={!night} onClick={() => setHour(12)}>Mediodía</button>
                  <button type="button" aria-pressed={night} onClick={() => setHour(20)}>Noche</button>
                </div>
                <div className="app-card">
                  <div><b>{device.label}</b><span>{num.format(deviceNow)} kWh a las {hour}:00</span></div>
                  <p>{device.detail}</p>
                </div>
                <dl className="app-flow">
                  <div><dt>Genera</dt><dd>{num.format(flow.generated)}</dd></div>
                  <div><dt>Consume</dt><dd>{num.format(flow.demand)}</dd></div>
                  <div><dt>Compras</dt><dd>{num.format(flow.bought)}</dd></div>
                  <div><dt>Vendes</dt><dd>{num.format(flow.exported)}</dd></div>
                </dl>
              </div>
            )}

            {tab === "consumo" && (
              <div className="app-pane">
                <p className="app-kicker">Gastas hoy</p>
                <p className="app-big">{money.format(Math.max(0, dailyNet))}</p>
                <p className="app-sub">Sin paneles pagarías {money.format(dailyGrid)}</p>
                <div className="app-bars" role="group" aria-label="Consumo y generación por hora. Toca una barra.">
                  {r.hours.map((h) => (
                    <button key={h.hour} type="button" aria-label={`${h.hour}:00`} aria-pressed={h.hour === hour} onClick={() => setHour(h.hour)}>
                      <i className="gen" style={{ height: `${(h.generated / maxKwh) * 100}%` }} />
                      <i className="dem" style={{ height: `${(h.demand / maxKwh) * 100}%` }} />
                    </button>
                  ))}
                </div>
                <p className="app-legend"><i className="gen" /> Generas <i className="dem" /> Consumes · {hour}:00 → {num.format(flow.demand)} kWh</p>
                <ul className="app-list">
                  {appliances.map((a) => (
                    <li key={a.id}>
                      <span>{a.label}</span><b>{money.format(a.cost)}/día</b>
                      <em style={{ width: `${(a.kwh / maxApp) * 100}%` }} />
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
                <p className="app-kicker">Vendes hoy</p>
                <p className="app-big app-up">+{money.format(dailyCredit)}</p>
                <p className="app-sub">{num.format(dailyExportKwh)} kWh de excedente a {money.format(homeAssumptions.exportValue)}/kWh</p>
                {!scenario.solar ? (
                  <div className="app-card"><p>Con solo red no generas excedentes. Agrega paneles para empezar a vender.</p><button type="button" className="app-cta" onClick={() => setScenarioId("solar")}>Ver con paneles</button></div>
                ) : (
                  <>
                    <div className="app-bars app-bars-sell" aria-hidden="true">
                      {r.hours.map((h) => <span key={h.hour}><i style={{ height: `${(h.exported / maxExport) * 100}%` }} /></span>)}
                    </div>
                    <p className="app-legend">Excedente por hora · pico 12:00</p>
                  </>
                )}
                <ul className="app-ticker">
                  <li><span>Compra a la red</span><b>{money.format(homeAssumptions.importPrice)}</b></li>
                  <li><span>Pago por excedente (supuesto)</span><b className="app-up">{money.format(homeAssumptions.exportValue)}</b></li>
                  <li><span>Bolsa XM · oct. 2026</span><b>$615,5</b></li>
                </ul>
                <div className="app-seg" role="group" aria-label="Destino del excedente">
                  <button type="button" aria-pressed={scenarioId === "solar"} onClick={() => setScenarioId("solar")}>Vender a la red</button>
                  <button type="button" aria-pressed={scenarioId === "battery"} onClick={() => setScenarioId("battery")}>Guardar en batería</button>
                </div>
                <p className="app-tip">Al mes: {money.format(r.exportCredit)} por excedentes. {scenarioId === "battery" ? "La batería cubre parte de la noche y vendes menos." : "Guardar energía de día reduce lo que compras de noche."}</p>
              </div>
            )}
          </div>
          <nav className="app-tabs" aria-label="Secciones de la app">
            {tabs.map(({ id, label, d }) => (
              <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
                {label}
              </button>
            ))}
          </nav>
        </div>
        <p className="phone-caption">Maqueta interactiva: toca las pestañas, los puntos de la casa y las barras.</p>
      </div>

      <div className="phone-side">
        <p className="mono-label">Piloto de la app · Cali</p>
        <h4>Que cada familia vea, venda y decida</h4>
        <ul className="phone-why">
          <li><b>Ver</b><span>Un gemelo digital de la casa muestra qué aparato gasta y cuándo, hora por hora.</span></li>
          <li><b>Vender</b><span>La familia ve cuánto excedente entrega y cuánto le pagan, como un precio de mercado.</span></li>
          <li><b>Decidir</b><span>Mover el aire a las horas de sol o guardar energía cambia la factura, y la app lo muestra al instante.</span></li>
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
          <p>Un perfil horario que se repite durante {days} días. Compra a {money.format(homeAssumptions.importPrice)} COP/kWh y pago ilustrativo por excedentes a {money.format(homeAssumptions.exportValue)} COP/kWh. Paneles de {dec.format(homeAssumptions.solarCapacity)} kWp, batería de {homeAssumptions.batteryCapacity} kWh y eficiencia de {Math.round(homeAssumptions.batteryEfficiency * 100)} %. El precio de bolsa ($615,5/kWh) es el dato publicado por XM para octubre de 2026 y no es lo que recibe un hogar.</p>
          <p>La liquidación real depende de la tarifa, el comercializador y las reglas de excedentes aplicables. La recuperación simple excluye financiación, mantenimiento y reemplazos. Pantallas ilustrativas: no es una app publicada.</p>
        </details>
      </div>
    </div>
  );
}
