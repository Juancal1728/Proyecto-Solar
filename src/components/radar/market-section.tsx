import { indicatorTakeaway, marketStructure } from "@/data/radar.data";
import { SectionHeading } from "@/components/ui/section-heading";
import { MarketCharts } from "./market-charts";

type Side = "parks" | "rooftops";

const sides: { key: Side; label: string; tone: "dark" | "light"; barrier: string }[] = [
  { key: "parks", label: "Parques solares", tone: "dark", barrier: "Barreras altas" },
  { key: "rooftops", label: "Instalaciones en techos", tone: "light", barrier: "Barreras bajas" },
];

function split(text: string) {
  const i = text.indexOf(":");
  return i > 0 ? { head: text.slice(0, i), rest: text.slice(i + 1).trim() } : { head: text, rest: "" };
}

export function MarketSection() {
  const [type, ...rows] = marketStructure;
  return (
    <div className="section-tint">
      <section className="shell section chapter" id="mercado" tabIndex={-1}>
        <SectionHeading chapterId="mercado" label="Estructura e indicadores" title="Qué determina la competencia">
          En gran escala el kWh es homogéneo y se compite por costo y acceso a la red. En los techos el servicio se diferencia y la reputación decide la venta.
        </SectionHeading>
        <h3 className="block-title">Cómo compiten los proveedores</h3>
        <div className="versus">
          {sides.map(({ key, label, tone, barrier }) => {
            const { head, rest } = split(type[key]);
            return (
              <article key={key} className={`versus-card versus-${tone}`}>
                <div className="versus-top">
                  <p className="mono-label">{label}</p>
                  <span className="versus-chip">{barrier}</span>
                </div>
                <p className="versus-head">{head}</p>
                <p className="versus-sub">{rest}</p>
                <dl>
                  {rows.map((row) => (
                    <div key={row.factor}>
                      <dt>{row.factor}</dt>
                      <dd>{row[key]}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            );
          })}
        </div>
        <div className="data-panel">
          <h3 className="block-title">Tres indicadores, tres trayectorias</h3>
          <MarketCharts />
          <p className="takeaway"><strong>Lectura conjunta.</strong> {indicatorTakeaway}</p>
          <p className="data-note">La capacidad efectiva mide potencia comercial, los registros miden adopción y el precio de bolsa mide el costo de transar electricidad en el mercado mayorista. Cada serie usa los cortes que publica su fuente.</p>
        </div>
      </section>
    </div>
  );
}
