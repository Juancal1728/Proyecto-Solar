"use client";

import Image from "next/image";
import { useState } from "react";
import { actors } from "@/data/radar.data";

const icons: Record<string, string> = {
  bolt: "M13 2 4 14h6l-1 8 9-12h-6z",
  tool: "M14.7 6.3a4 4 0 0 0-5.4 5.1L3 17.7 6.3 21l6.3-6.3a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.4-.6-.6-2.4z",
  home: "M3 11 12 3l9 8v10h-6v-6H9v6H3z",
  scale: "M12 3v18M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0zM8 21h8",
};

function Icon({ kind, size = 20 }: { kind: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d={icons[kind] ?? icons.bolt} />
    </svg>
  );
}

export function ActorExplorer() {
  const [active, setActive] = useState(0);
  const actor = actors[active];
  return (
    <div className="actor-explorer">
      <div className="actor-tabs" role="tablist" aria-label="Actores del sector">
        {actors.map((a, i) => (
          <button key={a.name} id={`actor-tab-${i}`} role="tab" type="button" aria-selected={i === active} aria-controls="actor-panel" onClick={() => setActive(i)}>
            <span className="actor-tab-icon"><Icon kind={a.icon} /></span>
            <span><strong>{a.name}</strong><small>{a.entities.length} {a.entities.length === 1 ? "tipo" : "agentes"}</small></span>
          </button>
        ))}
      </div>
      <div className="actor-panel" id="actor-panel" role="tabpanel" aria-labelledby={`actor-tab-${active}`} key={active}>
        <div className="actor-who">
          <p className="mono-label">Quiénes son</p>
          <ul className="actor-logo-grid">
            {actor.entities.map((e) => (
              <li key={e.name}>
                {"logo" in e && e.logo ? (
                  <Image src={e.logo} alt={e.name} width={420} height={200} sizes="160px" />
                ) : (
                  <span className="actor-note-icon"><Icon kind={actor.icon} size={26} /></span>
                )}
                <span className="actor-entity-name">{e.name}</span>
                {"note" in e && e.note ? <small>{e.note}</small> : null}
              </li>
            ))}
          </ul>
        </div>
        <div className="actor-decisions">
          <div>
            <p className="mono-label">Compiten por</p>
            <p>{actor.compete}</p>
          </div>
          <div>
            <p className="mono-label">Deciden</p>
            <p>{actor.decide}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
