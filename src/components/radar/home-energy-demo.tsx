"use client";

import Image from "next/image";
import { useState } from "react";
import {
  deviceEnergy, homeAssumptions, homeDevices, homeScenarios, simulateHome,
  type CoolingSchedule, type HomeDeviceId, type HomeScenario,
} from "@/data/home-energy.data";

const money = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
const energy = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 2 });
const decimal = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 1 });

export function HomeEnergyDemo() {
  const [scenarioId, setScenarioId] = useState<HomeScenario["id"]>("solar");
  const [deviceId, setDeviceId] = useState<HomeDeviceId>("panels");
  const [period, setPeriod] = useState<"day" | "night">("day");
  const [cooling, setCooling] = useState<CoolingSchedule>("evening");

  const scenario = homeScenarios.find(({ id }) => id === scenarioId) ?? homeScenarios[1];
  const device = homeDevices.find(({ id }) => id === deviceId) ?? homeDevices[0];
  const result = simulateHome(scenario, cooling);
  const hour = period === "day" ? 12 : 20;
  const flow = result.hours[hour];
  const selectedEnergy = device.id === "panels" ? flow.generated : deviceEnergy(device.id, hour, cooling);
  const monthlyDeviceEnergy = device.id === "panels" ? null : result.hours.reduce(
    (total, reading) => total + deviceEnergy(device.id, reading.hour, cooling) * homeAssumptions.billingDays, 0,
  );

  return (
    <section className="home-demo" aria-labelledby="home-demo-title">
      <div className="home-console">
        <div className="home-console-header">
          <div>
            <h3 id="home-demo-title">Explorá una vivienda solar</h3>
            <p>Vivienda de ejemplo en Cali. Elegí un punto de la maqueta.</p>
          </div>
          <fieldset className="home-period">
            <legend className="sr-only">Hora de la simulación</legend>
            <button type="button" aria-pressed={period === "day"} onClick={() => setPeriod("day")}>Mediodía</button>
            <button type="button" aria-pressed={period === "night"} onClick={() => setPeriod("night")}>Noche</button>
          </fieldset>
        </div>

        <div className="home-stage" data-period={period}>
          <Image src="/solar-home-model.webp" alt="Maqueta en perspectiva de una vivienda con techo solar y habitaciones visibles" fill sizes="(max-width: 850px) 94vw, 700px" />
          {homeDevices.map(({ id, label, x, y }, index) => (
            <button key={id} className="home-hotspot" type="button" aria-label={`${index + 1}. ${label}`} aria-controls="home-device-detail" aria-pressed={device.id === id} style={{ left: `${x}%`, top: `${y}%` }} onClick={() => setDeviceId(id)}>
              <span aria-hidden="true">{index + 1}</span>
            </button>
          ))}
        </div>
        <div className="home-device" id="home-device-detail">
          <div aria-live="polite">
            <div className="home-device-heading">
              <h4>{device.label}</h4>
              <strong>{energy.format(selectedEnergy)} kWh</strong>
            </div>
            <p>{device.detail} La cifra corresponde a {period === "day" ? "12:00–13:00" : "20:00–21:00"}.</p>
            {monthlyDeviceEnergy !== null && <p className="home-device-cost">
              {decimal.format(monthlyDeviceEnergy)} kWh al mes · {money.format(monthlyDeviceEnergy * homeAssumptions.importPrice)} COP si todo se compra a la red
            </p>}
          </div>
          {device.id === "cooling" && (
            <fieldset className="home-cooling">
              <legend>Horario del aire acondicionado</legend>
              <button type="button" aria-pressed={cooling === "afternoon"} onClick={() => setCooling("afternoon")}>11:00–16:00</button>
              <button type="button" aria-pressed={cooling === "evening"} onClick={() => setCooling("evening")}>18:00–23:00</button>
            </fieldset>
          )}
        </div>

        <dl className="home-flow" aria-label="Flujo de energía durante la hora seleccionada">
          <div><dt>Consume</dt><dd>{energy.format(flow.demand)} kWh</dd></div>
          <div><dt>Genera</dt><dd>{energy.format(flow.generated)} kWh</dd></div>
          <div><dt>Toma de batería</dt><dd>{energy.format(flow.fromBattery)} kWh</dd></div>
          <div><dt>Compra a red</dt><dd>{energy.format(flow.bought)} kWh</dd></div>
        </dl>
      </div>

      <div className="home-results">
        <fieldset className="home-scenarios">
          <legend>Compará instalaciones</legend>
          {homeScenarios.map(({ id, label }) => (
            <label key={id}>
              <input type="radio" name="home-scenario" value={id} checked={scenario.id === id} onChange={() => setScenarioId(id)} />
              {label}
            </label>
          ))}
        </fieldset>

        <div className="home-live-results" aria-live="polite">
          <p className="home-result-label">Ahorro estimado frente a solo red</p>
          <p className="home-savings">{money.format(result.monthlySavings)} <small>COP al mes</small></p>
          <dl className="home-bill">
            <div><dt>Factura si usás solo red</dt><dd>{money.format(result.withoutSolar)}</dd></div>
            <div><dt>Energía comprada ({decimal.format(result.monthly.bought)} kWh)</dt><dd>{money.format(result.billedImports)}</dd></div>
            <div><dt>Reconocimiento supuesto por excedentes ({decimal.format(result.monthly.exported)} kWh)</dt><dd>{money.format(result.exportCredit)}</dd></div>
            <div className="home-total"><dt>Factura neta modelada</dt><dd>{money.format(result.netBill)}</dd></div>
          </dl>
          {scenario.solar && <dl className="home-investment">
            <div><dt>Inversión supuesta</dt><dd>{money.format(scenario.equipmentCost)}</dd></div>
            {result.paybackYears !== null && <div><dt>Recuperación simple</dt><dd>{decimal.format(result.paybackYears)} años</dd></div>}
            <div><dt>Consumo cubierto con energía solar</dt><dd>{decimal.format(result.solarCoverage * 100)} %</dd></div>
          </dl>}
        </div>

        <details className="home-assumptions">
          <summary>Supuestos del cálculo</summary>
          <p>Un perfil horario que se repite durante {homeAssumptions.billingDays} días. Compra a {money.format(homeAssumptions.importPrice)} COP/kWh y reconocimiento ilustrativo a {money.format(homeAssumptions.exportValue)} COP/kWh. Paneles de {decimal.format(homeAssumptions.solarCapacity)} kWp, batería de {homeAssumptions.batteryCapacity} kWh y eficiencia de {Math.round(homeAssumptions.batteryEfficiency * 100)} %.</p>
          <p>La liquidación real depende de la tarifa, el comercializador y las reglas de excedentes aplicables. La recuperación simple excluye financiación, mantenimiento y reemplazos.</p>
        </details>
      </div>
    </section>
  );
}
