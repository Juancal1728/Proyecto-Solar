import { SourceNote } from "@/components/ui/source-note";
import { MetricBars } from "@/components/ui/metric-bars";
import { metrics } from "@/data/radar.data";

export function MarketCharts() {
  return (
    <div className="mc-grid">
      {metrics.map((metric) => (
        <figure className="mc-card" id={metric.id} key={metric.id}>
          <figcaption>
            <strong>{metric.title}</strong>
            <span>{metric.chartUnit}</span>
          </figcaption>
          <p className="mc-value">{metric.value}{metric.unit && <small>{metric.unit}</small>}</p>
          <p className="mc-change"><span aria-hidden="true">▲</span> {metric.change}</p>
          <MetricBars points={metric.points.map(({ label, value }) => ({ label, value }))} unit={metric.chartUnit} decimals={metric.id === "precio-bolsa" ? 1 : 0} name={metric.title} />
          <p className="mc-says">{metric.delta}</p>
          <details className="mc-more">
            <summary>Ver detalle</summary>
            <p>{metric.reading}</p>
          </details>
          <SourceNote items={metric.src} />
        </figure>
      ))}
    </div>
  );
}
