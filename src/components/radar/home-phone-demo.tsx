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
  { id: "carro", label: "Carro", d: "M4 13l2-5h12l2 5v4H4zM6 17v2M18 17v2M8 14h.01M16 14h.01" },
  { id: "respaldo", label: "Respaldo", d: "M13 2 4 14h7l-1 8 9-12h-7z" },
  { id: "ayudas", label: "Ayudas", d: "M12 3l8 3v6c0 5-3.5 8-9 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4" },
] as const;
const EV_DAY = 5; // kWh por día (≈150 al mes)
const EV_KW = 2.5; // potencia de carga en casa
const RATE = 0.35; // tarifa de renta de ejemplo
const loads = [
  { id: "fridge", label: "Nevera", w: 40 },
  { id: "wifi", label: "Wi-Fi", w: 12 },
  { id: "sat", label: "Internet satelital", w: 75 },
  { id: "lights", label: "Luces", w: 100 },
  { id: "pc", label: "Computador y celulares", w: 60 },
  { id: "ac", label: "Aire acondicionado", w: 780 },
] as const;
const steps = ["Cotizar con un instalador verificado", "Pedir el certificado de la UPME", "Instalar y registrar el sistema", "Declarar la deducción en la renta"];
type Tab = (typeof tabs)[number]["id"];

export function HomePhoneDemo() {
  const [tab, setTab] = useState<Tab>("carro");
  const [scenarioId, setScenarioId] = useState<HomeScenario["id"]>("battery");
  const [deviceId, setDeviceId] = useState<HomeDeviceId>("panels");
  const [hour, setHour] = useState(12);
  const [cooling, setCooling] = useState<CoolingSchedule>("evening");
  const [unit, setUnit] = useState<"kwh" | "cop">("cop");
  const [period, setPeriod] = useState<(typeof periods)[number]["id"]>("dia");
  const [evPick, setEvPick] = useState<number | null>(null);
  const [renta, setRenta] = useState(true);
  const [grupo, setGrupo] = useState(false);
  const [done, setDone] = useState<boolean[]>([false, false, false, false]);
  const [goal, setGoal] = useState(250000);
  const [alertOn, setAlertOn] = useState(true);
  const [alertAt, setAlertAt] = useState(700);
  const [homes, setHomes] = useState(50);
  const [joined, setJoined] = useState(false);
  const [loadsOn, setLoadsOn] = useState<boolean[]>([true, true, true, true, false, false]);
  const [hoursOut, setHoursOut] = useState(6);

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
  const sunFor = (start: number) => [0, 1].reduce((t, k) => t + Math.min(EV_KW, r.hours[start + k].exported), 0);
  const bestStart = Array.from({ length: 23 }, (_, i) => i).reduce((b, i) => (sunFor(i) > sunFor(b) ? i : b), 0);
  const evStart = evPick ?? bestStart;
  const setEvStart = (h: number) => setEvPick(h);
  const evSun = sunFor(evStart);
  const evCostDay = (EV_DAY - evSun) * homeAssumptions.importPrice + evSun * homeAssumptions.exportValue;
  const evNightCostDay = EV_DAY * homeAssumptions.importPrice;
  const evSaveMonth = (evNightCostDay - evCostDay) * days;
  const taxBase = scenario.solar ? scenario.equipmentCost : homeScenarios[1].equipmentCost;
  const taxSaving = renta ? taxBase * 0.5 * RATE : 0;
  const stepsDone = done.filter(Boolean).length;
  const goalPct = Math.min(100, Math.max(0, (r.netBill / goal) * 100));
  const bolsa = 615.5;
  const usable = scenario.battery ? homeAssumptions.batteryCapacity * homeAssumptions.batteryEfficiency : 0;
  const loadKw = loads.reduce((t, l, i) => t + (loadsOn[i] ? l.w : 0), 0) / 1000;
  const autonomy = usable > 0 && loadKw > 0 ? usable / loadKw : 0;
  const needKwh = loadKw * hoursOut;
  const coverPct = needKwh > 0 ? Math.min(100, (usable / needKwh) * 100) : 100;
  const optimize = () => {
    let sum = 0;
    let open = true;
    setLoadsOn(loads.map((l) => {
      if (open && sum + l.w <= (usable / 12) * 1000) { sum += l.w; return true; }
      open = false;
      return false;
    }));
  };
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
                <div className="g-card app-gridflow" aria-label="Cómo trabajan juntos el techo, la batería y la red interconectada">
                  <div><span aria-hidden="true">☀</span><b>Techo</b></div>
                  <i aria-hidden="true">→</i>
                  <div data-off={!scenario.battery}><span aria-hidden="true">▮</span><b>Batería</b></div>
                  <i aria-hidden="true">⇄</i>
                  <div><span aria-hidden="true">⚡</span><b>Red</b></div>
                  <p>{scenario.battery ? "La batería guarda el sol del día y la red interconectada te respalda cuando falta o recibe lo que sobra. No te desconectas." : "Sin batería, lo que sobra sale a la red. Agrégala para guardarlo y usarlo de noche."}</p>
                </div>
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
                <section className="g-card app-goal">
                  <div><b>Meta de factura del mes</b><span>{money.format(goal)}</span></div>
                  <input type="range" min={100000} max={400000} step={10000} value={goal} onChange={(e) => setGoal(Number(e.target.value))} aria-label="Meta de factura mensual" />
                  <i aria-hidden="true"><u data-over={r.netBill > goal} style={{ width: `${goalPct}%` }} /></i>
                  <p>{r.netBill > goal ? `Te pasas ${money.format(r.netBill - goal)}. Mueve el aire a las horas de sol.` : `Vas bien: tu factura modelada es ${money.format(r.netBill)}.`}</p>
                </section>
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
                <section className="g-card app-alert">
                  <div className="app-row"><b>Alerta de precio en bolsa</b>
                    <button type="button" className="app-switch" role="switch" aria-checked={alertOn} aria-label="Alerta de precio" onClick={() => setAlertOn(!alertOn)}><i /></button>
                  </div>
                  <input type="range" min={400} max={900} step={50} value={alertAt} onChange={(e) => setAlertAt(Number(e.target.value))} disabled={!alertOn} aria-label="Umbral de alerta" />
                  <p>{!alertOn ? "Alerta apagada." : bolsa >= alertAt ? `Alerta activa: la bolsa ($${num.format(bolsa)}) superó $${alertAt}. Buen momento para guardar energía.` : `Te avisamos si la bolsa pasa de $${alertAt}. Hoy está en $${num.format(bolsa)}.`}</p>
                </section>
                <section className="g-card app-alert">
                  <div className="app-row"><b>Vender en bloque con vecinos</b><span>{homes} hogares</span></div>
                  <input type="range" min={5} max={500} step={5} value={homes} onChange={(e) => setHomes(Number(e.target.value))} aria-label="Hogares en el bloque" />
                  <p>{num.format((homes * r.monthly.exported) / 1000)} MWh al mes y {money.format(homes * r.exportCredit)} en excedentes. Un bloque negocia mejor que una casa sola.</p>
                  <button type="button" className="app-cta" aria-pressed={joined} onClick={() => setJoined(!joined)}>{joined ? "Estás en el bloque ✓" : "Unirme al bloque"}</button>
                </section>
                <div className="app-fab" role="group" aria-label="Destino del excedente">
                  <button type="button" aria-pressed={scenarioId === "solar"} onClick={() => setScenarioId("solar")}>Vender a la red</button>
                  <button type="button" aria-pressed={scenarioId === "battery"} onClick={() => setScenarioId("battery")}>Guardar en batería</button>
                </div>
              </div>
            )}

            {tab === "carro" && (
              <div className="app-pane">
                <section className="g-card app-hero app-hero-img">
                  <Image src="/ev-car.webp" alt="Carro eléctrico" width={150} height={97} className="app-hero-photo" />
                  <p className="app-kicker">Cargar el carro cuesta</p>
                  <p className="app-big">{money.format(evCostDay)}<small> hoy</small></p>
                  <p className="app-sub">{num.format(EV_DAY)} kWh · unos 33 km · {Math.round((evSun / EV_DAY) * 100)} % con sol del techo</p>
                  {!scenario.solar && <p className="app-empty">Sin paneles todo se compra a la red. <button type="button" className="app-cta" onClick={() => setScenarioId("solar")}>Ver con paneles</button></p>}
                </section>
                <div className="g-card app-bars" role="group" aria-label="Hora de inicio de la carga. Toca una barra.">
                  {r.hours.map((h) => (
                    <button key={h.hour} type="button" data-ev={h.hour >= evStart && h.hour < evStart + 2} aria-label={`Empezar a las ${h.hour}:00`} aria-pressed={h.hour === evStart} disabled={h.hour > 22} onClick={() => setEvStart(h.hour)}>
                      <i className="gen" style={{ height: `${(h.exported / maxKwh) * 100}%` }} />
                      <i className="dem" style={{ height: `${(h.demand / maxKwh) * 100}%` }} />
                    </button>
                  ))}
                </div>
                <p className="app-legend"><i className="gen" /> Sol que sobra <i className="dem" /> Consumo · carga {evStart}:00–{evStart + 2}:00</p>
                <div className="app-seg" role="group" aria-label="Cuándo cargar">
                  <button type="button" aria-pressed={evStart === 19} onClick={() => setEvStart(19)}>Al llegar (19 h)</button>
                  <button type="button" aria-pressed={evStart === bestStart} onClick={() => setEvStart(bestStart)}>Mejor hora ({bestStart} h)</button>
                </div>
                <dl className="app-flow">
                  <div className="g-card"><dt>Con sol</dt><dd className="app-up">{num.format(evSun)} kWh</dd></div>
                  <div className="g-card"><dt>De la red</dt><dd>{num.format(EV_DAY - evSun)} kWh</dd></div>
                  <div className="g-card"><dt>Ahorro al mes</dt><dd className="app-up">{money.format(evSaveMonth)}</dd></div>
                  <div className="g-card"><dt>Si cargas de noche</dt><dd>{money.format(evNightCostDay)}</dd></div>
                </dl>
                <p className="app-tip">{evSun > 0 ? "Cargar con sol usa el excedente que de otra forma se vendería barato." : "A esta hora no sobra sol: toda la carga se compra a la red."}</p>
              </div>
            )}

            {tab === "respaldo" && (
              <div className="app-pane">
                <section className="g-card app-hero">
                  <p className="app-kicker">Si se va la luz, aguantas</p>
                  <p className="app-big">{scenario.battery ? `${dec.format(autonomy)} h` : "0 h"}</p>
                  <p className="app-sub">{scenario.battery ? `Batería de ${homeAssumptions.batteryCapacity} kWh · carga prioritaria de ${num.format(loadKw * 1000)} W` : "Con solo paneles, el inversor se apaga en un corte"}</p>
                  {!scenario.battery && <p className="app-empty">Los sistemas conectados a la red se apagan por seguridad. <button type="button" className="app-cta" onClick={() => setScenarioId("battery")}>Agregar batería</button></p>}
                </section>
                <section className="g-card app-alert">
                  <div className="app-row"><b>Duración del corte</b><span>{hoursOut} h</span></div>
                  <input type="range" min={1} max={24} value={hoursOut} onChange={(e) => setHoursOut(Number(e.target.value))} aria-label="Horas sin luz" />
                  <i className="app-meter" aria-hidden="true"><u data-over={coverPct < 100} style={{ width: `${coverPct}%` }} /></i>
                  <p>{!scenario.battery ? "Sin batería no hay respaldo." : coverPct >= 100 ? `Cubierto: necesitas ${num.format(needKwh)} kWh y la batería entrega ${num.format(usable)} kWh.` : `Te faltan ${num.format(needKwh - usable)} kWh. Apaga cargas grandes o de día usa los paneles.`}</p>
                </section>
                <ul className="app-list app-loads" aria-label="Qué mantener encendido">
                  {loads.map((l, i) => (
                    <li key={l.id} className="g-card">
                      {l.id === "sat" ? <Image src="/starlink-dish.webp" alt="" width={34} height={26} className="app-load-img" /> : <i aria-hidden="true" />}
                      <span>{l.label}<small>{l.w} W</small></span>
                      <button type="button" className="app-switch" role="switch" aria-checked={loadsOn[i]} aria-label={l.label} onClick={() => setLoadsOn(loadsOn.map((v, j) => (j === i ? !v : v)))}><i /></button>
                    </li>
                  ))}
                </ul>
                <button type="button" className="app-cta app-wide" onClick={optimize} disabled={!scenario.battery}>Priorizar para pasar 12 horas</button>
                <p className="app-tip">De día los paneles alimentan estas cargas y recargan la batería. El internet satelital necesita electricidad: panel y batería mantienen la conexión.</p>
              </div>
            )}

            {tab === "ayudas" && (
              <div className="app-pane">
                <section className="g-card app-hero">
                  <p className="app-kicker">Tu inversión queda en</p>
                  <p className="app-big">{money.format(taxBase - taxSaving)}</p>
                  <p className="app-sub">{renta ? `Ahorras ${money.format(taxSaving)} con la deducción de renta` : "Sin renta no hay deducción; sí IVA y aranceles"}</p>
                </section>
                <div className="g-card app-alert">
                  <div className="app-row"><b>Declaro renta</b>
                    <button type="button" className="app-switch" role="switch" aria-checked={renta} aria-label="Declaro renta" onClick={() => setRenta(!renta)}><i /></button>
                  </div>
                  <div className="app-row"><b>Lo hago con otras familias</b>
                    <button type="button" className="app-switch" role="switch" aria-checked={grupo} aria-label="Trámite en grupo" onClick={() => setGrupo(!grupo)}><i /></button>
                  </div>
                </div>
                <ul className="app-list app-checks">
                  <li className="g-card" data-on={renta}><span>Deducción de renta del 50 %</span><b>{renta ? "Aplica" : "No aplica"}</b></li>
                  <li className="g-card" data-on={renta}><span>Depreciación acelerada</span><b>{renta ? "Aplica" : "No aplica"}</b></li>
                  <li className="g-card" data-on="true"><span>IVA excluido</span><b>Con certificado</b></li>
                  <li className="g-card" data-on="true"><span>Aranceles exentos</span><b>Con certificado</b></li>
                  <li className="g-card" data-on={grupo}><span>Trámite del certificado</span><b>{grupo ? "Una sola solicitud" : "Individual"}</b></li>
                </ul>
                <section className="g-card app-steps">
                  <div className="app-row"><b>Tu ruta</b><span>{stepsDone} de {steps.length}</span></div>
                  <i aria-hidden="true"><u style={{ width: `${(stepsDone / steps.length) * 100}%` }} /></i>
                  {steps.map((t, i) => (
                    <button key={t} type="button" role="checkbox" aria-checked={done[i]} onClick={() => setDone(done.map((v, j) => (j === i ? !v : v)))}><em aria-hidden="true">{done[i] ? "✓" : i + 1}</em>{t}</button>
                  ))}
                </section>
                <p className="app-tip">Ejemplo con tarifa de renta de 35 %. La deducción se usa en varios años y depende de tu renta.</p>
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
        <p className="phone-caption">Maqueta interactiva: mueve la hora, carga el carro, prepara un apagón, revisa tus ayudas y únete a un bloque.</p>
      </div>

      <div className="phone-side">
        <p className="mono-label">Piloto de la app · Cali</p>
        <h4>Que cada familia vea, venda y decida</h4>
        <ul className="phone-why">
          <li><i aria-hidden="true">01</i><b>Ver</b><span>Un gemelo digital de la casa muestra qué aparato gasta y cuándo, hora por hora.</span></li>
          <li><i aria-hidden="true">02</i><b>Vender</b><span>La familia ve cuánto excedente entrega y cuánto le pagan, como un precio de mercado.</span></li>
          <li><i aria-hidden="true">03</i><b>Decidir</b><span>Mover el aire a las horas de sol o guardar energía cambia la factura, y la app lo muestra al instante.</span></li>
          <li><i aria-hidden="true">04</i><b>Cargar</b><span>Programa la carga del carro eléctrico en las horas de sol y muestra el ahorro frente a cargar de noche.</span></li>
          <li><i aria-hidden="true">05</i><b>Tramitar</b><span>Dice qué incentivos le tocan a la familia, si va sola o en grupo, y guía el certificado paso a paso.</span></li>
          <li><i aria-hidden="true">06</i><b>Respaldar</b><span>Modo apagón: elige qué sigue encendido (nevera, internet, luces) y ve cuántas horas aguanta la batería.</span></li>
          <li><i aria-hidden="true">07</i><b>Unirse</b><span>Alertas de precio, meta de factura y venta en bloque con vecinos.</span></li>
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
