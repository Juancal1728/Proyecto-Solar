import Image from "next/image";
import { metrics } from "@/data/radar.data";

export function RadarHero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <Image src="/solar-farm.jpg" alt="" fill preload sizes="100vw" className="hero-image" />
        <div className="shell hero-content">
          <p className="hero-label">Radar Económico Sectorial <span aria-hidden="true" /> Diciembre de 2026</p>
          <h1 id="hero-title">Energía solar<br />en Colombia<span>.</span></h1>
          <p className="hero-summary">La generación crece. El reto es conectarla a la red y financiar su entrega cuando el sistema la necesita.</p>
          <a className="button" href="#panorama">Explorar el informe <span aria-hidden="true">↓</span></a>
        </div>
        <p className="hero-credit">Fotografía ilustrativa · James Smith</p>
      </section>

      <section className="snapshot-band" aria-label="Indicadores del sector">
        <div className="shell snapshot">
          {metrics.map(({ id, value, unit, title, delta }) => (
            <a href={`#${id}`} key={id}>
              <strong className="metric-value">{value}{unit && <> <small>{unit}</small></>}</strong>
              <span className="metric-label">{title}</span>
              <span className="metric-detail">{delta}</span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
