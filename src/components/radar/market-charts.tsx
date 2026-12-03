import { SourceNote } from "@/components/ui/source-note";
import { TrendColumns } from "@/components/ui/trend-columns";
import { metrics } from "@/data/radar.data";

const formatValue = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });
const formatPrice = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 1 });

export function MarketCharts() {
  return (
    <div className="chart-grid">
      {metrics.map((metric) => {
        const fmt = metric.id === "precio-bolsa" ? formatPrice : formatValue;
        const points = metric.points.map(({ label, value }) => ({ label, value, text: fmt.format(value) }));
        return (
          <figure className="ring-card trend-card" id={metric.id} key={metric.id}>
            <figcaption>
              <strong>{metric.title}</strong>
              <span>{metric.chartUnit}</span>
            </figcaption>
            <p className="trend-value">{metric.value}{metric.unit && <small>{metric.unit}</small>}</p>
            <p className="trend-change"><span aria-hidden="true">▲</span> {metric.change}</p>
            <TrendColumns points={points} label={`${metric.chartTitle}: ${points.map((p) => `${p.label} ${p.text}`).join(", ")}`} />
            <p className="trend-says">{metric.delta}</p>
            <details className="trend-more">
              <summary>Ver detalle</summary>
              <p>{metric.reading}</p>
            </details>
            <SourceNote dark items={metric.src} />
          </figure>
        );
      })}
    </div>
  );
}
