import Image from "next/image";
import { navigation, referenceGroups } from "@/data/radar.data";
import { SourceLink } from "@/components/ui/source-link";

export function SiteFooter() {
  return (
    <footer id="fuentes" tabIndex={-1} className="site-footer">
      <div className="shell footer-panel">
        <div className="footer-grid">
          <div className="footer-intro">
            <p className="footer-label">Radar Económico Sectorial</p>
            <p className="footer-lead">Cómo integrar más energía solar a la red colombiana.</p>
            <p className="footer-affiliation">Universidad Icesi · Hub de Negocios</p>
          </div>
          <nav aria-labelledby="footer-sections">
            <h2 id="footer-sections">Secciones</h2>
            <ul className="footer-chapters">
              {navigation.map(({ id, label }) => (
                <li key={id}><a href={`#${id}`}>{label}<span aria-hidden="true">↗</span></a></li>
              ))}
            </ul>
          </nav>
          <section aria-labelledby="footer-sources">
            <h2 id="footer-sources">Fuentes y créditos</h2>
            <div className="footer-references">
              {referenceGroups.map(({ title, items }) => (
                <details key={title}>
                  <summary>{title}<span aria-hidden="true" /></summary>
                  <ul>
                    {items.map(({ href, name }) => <li key={href}><SourceLink href={href}>{name}</SourceLink></li>)}
                  </ul>
                </details>
              ))}
            </div>
          </section>
        </div>

        <div className="footer-meta">
          <p>Colombia · Diciembre de 2026</p>
          <a href="#inicio">Volver arriba <span aria-hidden="true">↑</span></a>
        </div>
        <div className="footer-signature" aria-hidden="true">
          <Image src="/radar-solar-wordmark.svg" width={414} height={92} alt="" unoptimized />
        </div>
      </div>
    </footer>
  );
}
