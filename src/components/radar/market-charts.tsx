import { RadialRings } from "@/components/ui/radial-rings";
import { SourceNote } from "@/components/ui/source-note";
import { metrics } from "@/data/radar.data";

const formatValue = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 1 });
const tones = ["#deeb93", "#8fd14f", "#58a700"]; // de afuera hacia adentro: el dato más reciente va afuera

export function MarketCharts() {
  return (
    <div className="chart-grid">
      {metrics.map((metric) => {
        const maxValue = Math.max(...metric.points.map(({ value }) => value));
        const ordered = [...metric.points].reverse();
        return (
          <figure className="ring-card" id={metric.id} key={metric.id}>
            <figcaption>
              <strong>{metric.chartTitle}</strong>
              <span>{metric.chartUnit}</span>
            </figcaption>
            <RadialRings
              label={`${metric.chartTitle}: ${metric.points.map(({ label, value }) => `${label} ${formatValue.format(value)}`).join(", ")}`}
              rings={ordered.map(({ value }, i) => ({ pct: (value / maxValue) * 100, color: tones[i] }))}
            >
              <b>{metric.value}</b>
              {metric.unit && <small>{metric.unit}</small>}
            </RadialRings>
            <p className="ring-delta">{metric.delta}</p>
            <ul className="ring-legend">
              {ordered.map(({ label, value }, i) => (
                <li key={label}><i style={{ background: tones[i] }} aria-hidden="true" /><span>{label}</span><strong>{formatValue.format(value)}</strong></li>
              ))}
            </ul>
            <p className="ring-reading">{metric.reading}</p>
            <SourceNote dark items={metric.src} />
          </figure>
        );
      })}
    </div>
  );
}
