"use client";

import { useState } from "react";
import { SourceNote } from "@/components/ui/source-note";
import { sources } from "@/data/radar.data";

const steps = [
  { id: "que", n: "1", name: "Qué", head: "Una app para la casa", points: ["Muestra qué aparato gasta y cuándo", "Dice cuánto vale el excedente", "Programa el carro y el respaldo"] },
  { id: "como", n: "2", name: "Cómo", head: "Empujones y venta en bloque", points: ["Cuota en la factura y precios de referencia", "Vecinos que venden juntos", "Excedente a precio de contrato"] },
  { id: "confianza", n: "3", name: "Confianza", head: "Instaladores verificados", points: ["Sello del Hub con RETIE", "Validación técnica del techo", "Cotizaciones comparables y garantía"] },
  { id: "piloto", n: "4", name: "Piloto", head: "Un barrio de Cali", points: ["Un grupo de instaladores verificados", "Familias con techo solar y batería", "Medir ahorro y excedente vendido"], stat: "24.447", statLabel: "techos y sistemas registrados hoy en el país" },
] as const;

export function HubProposal() {
  const [open, setOpen] = useState<(typeof steps)[number]["id"]>("que");
  const cur = steps.find((s) => s.id === open)!;
  return (
    <div className="hub-proposal">
      <p className="mono-label">La propuesta para el Hub</p>
      <h3>Una app para hogares, un bloque de excedentes y una red de confianza</h3>
      <div className="hp-body">
        <div className="hp-tabs" role="tablist" aria-label="Partes de la propuesta">
          {steps.map((s) => (
            <button key={s.id} type="button" role="tab" aria-selected={open === s.id} onClick={() => setOpen(s.id)}>
              <i aria-hidden="true">{s.n}</i>{s.name}
            </button>
          ))}
        </div>
        <div className="hp-panel" role="tabpanel" key={cur.id}>
          <h4>{cur.head}</h4>
          {"stat" in cur && <p className="hp-stat"><b>{cur.stat}</b><span>{cur.statLabel}</span></p>}
          <ul>{cur.points.map((p) => <li key={p}>{p}</li>)}</ul>
          {open === "piloto" && <SourceNote dark items={[{ name: "MinEnergía · techos registrados", href: sources.rooftops }]} />}
        </div>
      </div>
    </div>
  );
}
