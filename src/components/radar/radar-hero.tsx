import Image from "next/image";
import { metrics, reportRoute } from "@/data/radar.data";

export function RadarHero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <Image src="/solar-foothills.webp" alt="" fill preload sizes="100vw" className="hero-image" />
        <div className="shell hero-content">
          <p className="hero-label">Radar Económico Sectorial <span aria-hidden="true" /> Diciembre de 2026</p>
          <h1 id="hero-title">Energía solar<br />en Colombia<span>.</span></h1>
          <p className="hero-summary">La capacidad solar creció 62,5 % en nueve meses. El reto ahora es conectarla, almacenarla y financiarla.</p>
          <a className="button" href="#panorama">Explorar el informe <span aria-hidden="true">↓</span></a>
        </div>
        <p className="hero-credit">Imagen ilustrativa</p>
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

      <nav className="shell route" aria-label="Ruta del informe">
        <p className="route-title">Así está organizado el radar</p>
        <ol>
          {reportRoute.map(({ id, block, detail }) => (
            <li key={id}><a href={`#${id}`}><strong>{block}</strong><span>{detail}</span></a></li>
          ))}
        </ol>
      </nav>
    </>
  );
}
