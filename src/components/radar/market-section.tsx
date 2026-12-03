import { indicatorTakeaway, marketStructure } from "@/data/radar.data";
import { SectionHeading } from "@/components/ui/section-heading";
import { MarketCharts } from "./market-charts";

export function MarketSection() {
  return (
    <div className="section-tint">
      <section className="shell section chapter" id="mercado" tabIndex={-1}>
        <SectionHeading chapterId="mercado" label="Estructura e indicadores" title="Qué determina la competencia">
          En gran escala el kWh es homogéneo y se compite por costo y acceso a la red. En los techos el servicio se diferencia y la reputación decide la venta.
        </SectionHeading>
        <div className="structure">
          <h3>Cómo compiten los proveedores</h3>
          <table>
            <thead><tr><th scope="col">Factor</th><th scope="col">Parques solares</th><th scope="col">Instalaciones en techos</th></tr></thead>
            <tbody>
              {marketStructure.map(({ factor, parks, rooftops }) => (
                <tr key={factor}><th scope="row">{factor}</th><td>{parks}</td><td>{rooftops}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="data-panel">
          <h3>Tres indicadores, tres trayectorias</h3>
          <MarketCharts />
          <p className="takeaway"><strong>Lectura conjunta.</strong> {indicatorTakeaway}</p>
          <p className="data-note">La capacidad efectiva mide potencia comercial, los registros miden adopción y el precio de bolsa mide el costo de transar electricidad en el mercado mayorista. Cada serie usa los cortes que publica su fuente.</p>
        </div>
      </section>
    </div>
  );
}
