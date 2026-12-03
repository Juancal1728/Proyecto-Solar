import Image from "next/image";
import { metrics } from "@/data/radar.data";

export function RadarHero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <Image src="https://images.unsplash.com/photo-1502637098811-fa9526d2b659?auto=format&fit=crop&w=3840&q=85" alt="Parque solar a gran escala con miles de paneles en un valle desértico bajo un cielo azul" fill preload sizes="100vw" quality={85} className="hero-image" />
        <div className="hero-content">
          <div className="hero-copy">
            <p className="hero-label">Radar Económico Sectorial · Diciembre de 2026</p>
            <h1 id="hero-title">Energía solar en Colombia</h1>
            <p className="hero-summary">Crece más rápido que la red: la capacidad solar aumentó 62,5 % en nueve meses y el reto ahora es conectarla, almacenarla y financiarla.</p>
            <a className="button" href="#panorama">Explorar el informe <span aria-hidden="true">↓</span></a>
          </div>
        </div>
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
        <p className="shell snapshot-src">Fuentes: XM (capacidad y precio) y MinEnergía (techos). El detalle está bajo cada gráfico y en <a href="/referencias">Referencias</a>.</p>
      </section>
    </>
  );
}
