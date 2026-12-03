import { metrics } from "@/data/radar.data";

const formatValue = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 2 });

export function MarketCharts() {
  return (
    <div className="chart-grid">
      {metrics.map((metric) => {
        const maxValue = Math.max(...metric.points.map(({ value }) => value));
        return (
          <figure className="metric-chart" id={metric.id} key={metric.id}>
            <figcaption><strong>{metric.chartTitle}</strong><span>{metric.chartUnit}</span></figcaption>
            <ul>
              {metric.points.map(({ label, value }) => (
                <li key={label}>
                  <span className="chart-point"><span>{label}</span><strong>{formatValue.format(value)}</strong></span>
                  <span className="chart-track" aria-hidden="true"><span style={{ width: `${value / maxValue * 100}%` }} /></span>
                </li>
              ))}
            </ul>
            <p>{metric.reading}</p>
            <div className="chart-sources">
              {metric.references.map(({ href, name }) => <a className="source-link" href={href} key={name}>{name} <span aria-hidden="true">↗</span></a>)}
            </div>
          </figure>
        );
      })}
    </div>
  );
}
