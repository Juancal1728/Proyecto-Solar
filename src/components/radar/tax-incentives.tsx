"use client";

import { useState } from "react";
import { homeScenarios, simulateHome } from "@/data/home-energy.data";
import { SourceNote } from "@/components/ui/source-note";
import { sources } from "@/data/radar.data";

const money = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
const dec = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 1 });

const incentives = [
  { n: "50 %", t: "Deducción de renta", d: "Se descuenta de la renta el 50 % de la inversión, hasta en 15 años." },
  { n: "0 %", t: "IVA", d: "Los equipos y servicios certificados quedan excluidos de IVA." },
  { n: "0 %", t: "Aranceles", d: "Los equipos importados certificados quedan exentos de aranceles." },
  { n: "Rápida", t: "Depreciación acelerada", d: "El activo se deprecia más rápido y baja el impuesto en los primeros años." },
];

const tabs = [
  { id: "renta", label: "Declara renta" },
  { id: "sin", label: "No declara renta" },
  { id: "junto", label: "Varias familias" },
] as const;

const RATE = 0.35;

export function TaxIncentives() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("renta");
  const scenario = homeScenarios[1];
  const base = simulateHome(scenario, "evening");
  const cost = scenario.equipmentCost;
  const saving = cost * 0.5 * RATE;
  const net = cost - saving;
  const payNow = base.paybackYears;
  const payNet = base.monthlySavings > 0 ? net / (12 * base.monthlySavings) : null;

  const pv = (a: number, r: number, n: number) => (a * (1 - Math.pow(1 + r, -n))) / r;
  const vp = pv(4_800_000, 0.1225, 25);
  const invest = 44_000_000;
  const investNet = invest * (1 - 0.5 * RATE);
  const mm = (v: number) => `${v < 0 ? "−" : "+"}$${(Math.abs(v) / 1e6).toFixed(1).replace(".", ",")} M`;

  return (
    <div className="tax">
      <p className="mono-label">Incentivos tributarios</p>
      <h3 className="tax-title">El Estado cubre parte de la inversión, pero hay que tramitarlo</h3>
      <p className="tax-lead">La Ley 1715 de 2014, ajustada por la Ley 2099 de 2021, premia las inversiones solares. Todos los beneficios se piden con un certificado de la UPME.</p>

      <ul className="tax-incentives">
        {incentives.map(({ n, t, d }) => (
          <li key={t}><b>{n}</b><strong>{t}</strong><span>{d}</span></li>
        ))}
      </ul>
      <SourceNote items={[{ name: "Ley 1715 de 2014", href: sources.law1715 }, { name: "Ley 2099 de 2021", href: sources.law2099 }, { name: "DIAN · Decreto 895 de 2022", href: sources.taxDecree }, { name: "UPME · Resolución 563 de 2026", href: sources.upmeCert }]} />

      <div className="tax-panel">
        <div className="app-seg tax-seg" role="group" aria-label="Quién pide el incentivo">
          {tabs.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>

        {tab === "renta" && (
          <div className="tax-body">
            <dl className="tax-calc">
              <div><dt>Inversión del hogar tipo</dt><dd>{money.format(cost)}</dd></div>
              <div><dt>Ahorro de impuesto (50 % × tarifa de 35 %)</dt><dd className="tax-good">−{money.format(saving)}</dd></div>
              <div className="tax-total"><dt>Costo efectivo</dt><dd>{money.format(net)}</dd></div>
              <div><dt>Recuperación simple</dt><dd>{payNow !== null ? dec.format(payNow) : "—"} → <b>{payNet !== null ? dec.format(payNet) : "—"} años</b></dd></div>
            </dl>
            <p>La deducción solo ayuda a quien paga impuesto de renta y la usa a lo largo de varios años. Tarifa de 35 % usada como ejemplo.</p>
            <p className="tax-hub"><b>Para el Hub:</b> la app puede mostrar el costo efectivo del hogar antes y después del incentivo, y ayudar a pedir el certificado.</p>
          </div>
        )}

        {tab === "sin" && (
          <div className="tax-body">
            <p className="tax-big">Sin renta, sin deducción</p>
            <p>Una familia que no declara renta no puede usar la deducción ni la depreciación. Le quedan la exclusión de IVA y la exención de aranceles sobre los equipos certificados, y eso depende de que el proveedor y el proyecto tengan el certificado.</p>
            <p className="tax-hub"><b>Para el Hub:</b> la app puede decir en segundos qué incentivos le tocan a cada hogar, según declare renta o no.</p>
          </div>
        )}

        {tab === "junto" && (
          <div className="tax-body">
            <ul className="tax-list">
              <li><b>Una solicitud, varios titulares.</b> La UPME define al solicitante como una persona o un conjunto de personas, naturales o jurídicas, titulares de la inversión.</li>
              <li><b>Comunidades energéticas.</b> Las que hacen proyectos de autoconsumo y cumplen los criterios del Ministerio pueden quedar exentas de la tarifa del trámite.</li>
              <li><b>Trámite barato.</b> Para la inversión de un hogar tipo (menos de 275 UVT) el pago mínimo es de 1,2 UVT.</li>
            </ul>
            <p className="tax-hub"><b>Para el Hub:</b> agrupar familias y llevar un solo trámite baja el costo y el esfuerzo de cada una.</p>
          </div>
        )}
      </div>

      <div className="tax-why">
        <article>
          <p className="mono-label">Micro · Incentivo como subsidio</p>
          <h4>El incentivo baja el precio efectivo y cambia la decisión</h4>
          <p>Con la tasa en 12,25 %, los ahorros de $4,8 millones al año valen {mm(vp).slice(1)} hoy. Una inversión de $44 millones destruye valor, y con la deducción (ejemplo de 17,5 % menos) cuesta {(investNet / 1e6).toFixed(1).replace(".", ",")} M y empieza a crear valor.</p>
          <dl>
            <div><dt>Valor neto sin incentivo</dt><dd className="tax-bad">{mm(vp - invest)}</dd></div>
            <div><dt>Valor neto con deducción</dt><dd className="tax-good">{mm(vp - investNet)}</dd></div>
          </dl>
          <small>Cálculo del equipo con la tasa del BanRep (12,25 %) y la Ley 2099. Simplificación: la deducción se recibe en varios años, así que su valor real es algo menor.</small>
          <SourceNote items={[{ name: "BanRep · decisión de octubre", href: sources.rateHold }, { name: "Decreto 895 de 2022", href: sources.taxDecree }]} />
        </article>
        <article>
          <p className="mono-label">Macro · Política fiscal</p>
          <h4>El Estado cede recaudo para adelantar la transición</h4>
          <p>La deducción, la exclusión de IVA y la exención de aranceles son gasto tributario: el Estado recauda menos hoy para que se instale más solar. Con crédito caro, ese beneficio compensa una parte del costo de financiar.</p>
          <p className="tax-hub"><b>Para el Hub:</b> la app calcula el valor neto de cada hogar con y sin incentivo antes de que decida.</p>
        </article>
      </div>
    </div>
  );
}
