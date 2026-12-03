import Image from "next/image";
import { SourceNote } from "@/components/ui/source-note";
import { sources } from "@/data/radar.data";
import { homeAssumptions } from "@/data/home-energy.data";

const usable = homeAssumptions.batteryCapacity * homeAssumptions.batteryEfficiency;
const essentialW = 40 + 12 + 75 + 100; // nevera, wifi, internet satelital, luces
const withAcW = essentialW + 780;
const hEss = usable / (essentialW / 1000);
const hAc = usable / (withAcW / 1000);
const fmt = (n: number) => n.toFixed(1).replace(".", ",");

const stats = [
  { n: "266,6 GWh/día", t: "Récord de demanda", d: "En septiembre de 2026 se superó el máximo de agosto (263,3), con anomalías de temperatura de hasta 2 °C en el Caribe (XM)." , src: [{ name: "Valor&Negocios (XM)", href: sources.heatDemand }] },
  { n: "+9,42 %", t: "Hogares y pequeños negocios", d: "El mercado regulado consumió más en agosto, mientras industria y comercio del mercado no regulado bajaron 1,5 % (XM)." , src: [{ name: "Valor&Negocios (XM)", href: sources.heatDemand }] },
  { n: "103 GWh/día", t: "Térmica necesaria", d: "Sin esa generación térmica diaria, XM ve riesgo de abastecimiento en el verano 2026-2027." , src: [{ name: "El Colombiano (XM)", href: sources.thermalRisk }] },
  { n: "56.793", t: "Conexiones satelitales", d: "Eran 56.793 en 2024, 119,2 % más que un año antes (CRC). Starlink y Claro pasaron la evaluación del sandbox de MinTIC." , src: [{ name: "Intelligent CIO (CRC, MinTIC)", href: sources.satSandbox }] },
];

export function BackupSection() {
  return (
    <section className="shell section" id="respaldo" aria-labelledby="respaldo-title">
      <p className="mono-label">Casos extremos · Independencia de la red</p>
      <h2 id="respaldo-title" className="syn-title">Si la red falla, la casa puede seguir</h2>
      <p className="syn-lead">El calor récord, El Niño y las obras atrasadas hacen más probables los cortes. Depender de un solo proveedor es un riesgo, y un sistema conectado a la red no lo elimina: se apaga cuando la red cae. Con batería, la familia decide qué sigue encendido.</p>

      <ul className="back-stats">
        {stats.map(({ n, t, d, src }) => (
          <li key={t}><b>{n}</b><strong>{t}</strong><span>{d}</span><SourceNote items={src} /></li>
        ))}
      </ul>

      <div className="back-cols">
        <article>
          <p className="mono-label">Sistema interconectado</p>
          <h3>Por qué un sistema conectado se apaga en un corte</h3>
          <div className="back-photo"><Image src="/grid-tied-home.webp" alt="Esquema de una casa con paneles, inversor DC a AC, medidor y conexión a la red" fill sizes="(max-width: 1000px) 90vw, 560px" /></div>
          <p>Los paneles producen corriente continua (DC), el inversor la pasa a alterna (AC) y el medidor cuenta lo que entra y sale de la red. Por seguridad de quienes reparan la línea, la mayoría de los inversores conectados a la red se apagan en un corte, aunque haya sol. Para seguir con luz hace falta una batería y un inversor con modo de respaldo.</p>
        </article>
        <article>
          <p className="mono-label">Priorizar</p>
          <h3>Con prioridades, la batería rinde cuatro veces más</h3>
          <div className="back-photo"><Image src="/starlink-dish.webp" alt="Antena de internet satelital Starlink" fill sizes="(max-width: 1000px) 90vw, 560px" /></div>
          <div className="back-compare">
            <div><b>{fmt(hEss)} h</b><span>Nevera, Wi-Fi, internet satelital y luces ({essentialW} W)</span></div>
            <div><b>{fmt(hAc)} h</b><span>Lo mismo más el aire acondicionado ({withAcW} W)</span></div>
          </div>
          <p>Con la batería de {homeAssumptions.batteryCapacity} kWh del modelo, los consumos esenciales duran toda una noche y el aire la agota en poco más de dos horas. El internet satelital también necesita electricidad: en zonas rurales o con red inestable, panel y batería son lo que mantiene la conexión.</p>
        </article>
      </div>

      <div className="dem-hub">
        <p><b>Idea económica:</b> la batería es un seguro. Se paga una prima (su costo) para proteger lo que más importa, y la red local, con un solo operador, es un monopolio natural: la familia no puede elegir otro proveedor, pero sí reducir su dependencia.</p>
        <p><b>Para el Hub:</b> la pestaña Respaldo de la app deja elegir qué sigue encendido y calcula las horas de autonomía. Los consumos del internet satelital (75 W) y del computador (60 W) son supuestos del equipo que deben verificarse con la ficha de cada equipo.</p>
      </div>
    </section>
  );
}
