import { metrics } from "./radar-data";

const formatValue = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 2 });

export function MarketCharts({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "chart-grid chart-grid-compact" : "chart-grid"}>
      {metrics.map((metric) => {
        const maxValue = Math.max(...metric.points.map(({ value }) => value));
        return (
          <figure className="metric-chart" key={metric.chartTitle}>
            <figcaption><strong>{metric.chartTitle}</strong><span>{metric.chartUnit}</span></figcaption>
            <ul>
              {metric.points.map(({ label, value }) => (
                <li key={label}>
                  <span className="chart-point"><span>{label}</span><strong>{formatValue.format(value)}</strong></span>
                  <span className="chart-track" aria-hidden="true"><span style={{ width: `${value / maxValue * 100}%` }} /></span>
                </li>
              ))}
            </ul>
            {!compact && <p>{metric.reading}</p>}
            <div className="chart-sources">
              {metric.references.map(({ href, name }) => <a className="source-link" href={href} key={name}>{name} <span aria-hidden="true">↗</span></a>)}
            </div>
          </figure>
        );
      })}
    </div>
  );
}
