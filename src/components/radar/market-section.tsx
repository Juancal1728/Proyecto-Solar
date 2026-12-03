import { marketStructure, sources } from "@/data/radar.data";
import { SectionHeading } from "@/components/ui/section-heading";
import { SourceLink } from "@/components/ui/source-link";
import { MarketCharts } from "./market-charts";

export function MarketSection() {
  return (
    <div className="section-tint">
      <section className="shell section chapter" id="mercado" tabIndex={-1}>
        <SectionHeading label="Competencia y datos" title="Qué determina la competencia">
          La conexión a la red condiciona la entrada de los parques. En los techos, la reputación ayuda a distinguir a los instaladores.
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
          <p>Seis agentes poseen el 72 % de la capacidad total del sistema, considerando todas las tecnologías. Un estudio de la UPME de 2025 cita 148 instaladoras en un directorio sectorial.</p>
          <div className="source-list">
            <SourceLink href={sources.grid}>Superservicios · concentración</SourceLink>
            <SourceLink href={sources.installers}>UPME · cadena de valor solar</SourceLink>
          </div>
        </div>
        <div className="data-panel">
          <h3>Tres indicadores, tres trayectorias</h3>
          <MarketCharts />
          <p className="data-note">La capacidad efectiva mide potencia comercial, los registros miden adopción y el precio de bolsa mide el costo de transar electricidad en el mercado mayorista. Cada serie usa los cortes que publica su fuente.</p>
        </div>
      </section>
    </div>
  );
}
