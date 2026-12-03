import { sources } from "@/data/radar.data";
import { SourceLink } from "@/components/ui/source-link";
import { Brand } from "./site-header";

export function SiteFooter() {
  return (
    <footer id="fuentes" tabIndex={-1} className="site-footer">
      <div className="shell footer-inner">
        <div>
          <Brand />
          <p>Radar Económico Sectorial<br />Universidad Icesi · Hub de Negocios</p>
        </div>
        <div>
          <h2>Fuentes y créditos</h2>
          <ul>
            <li><SourceLink href={sources.capacity2025}>Capacidad solar · XM, cierre de 2025</SourceLink></li>
            <li><SourceLink href={sources.capacity2026}>Capacidad solar · XM, tercer trimestre de 2026</SourceLink></li>
            <li><SourceLink href={sources.rooftopSeries}>Serie de techos solares · MinEnergía y UPME</SourceLink></li>
            <li><SourceLink href="https://unsplash.com/photos/solar-farm-in-green-agricultural-fields-i_mY2Y62vh0">Parque solar · James Smith / Unsplash</SourceLink></li>
            <li><SourceLink href="https://unsplash.com/photos/a-solar-panel-on-the-roof-of-a-house-U0ys6tX7UMU">Techo solar · Michael Roberts / Unsplash</SourceLink></li>
          </ul>
        </div>
        <div>
          <h2>Referencia visual</h2>
          <ul>
            <li><SourceLink href={sources.t1}>T1 Energy</SourceLink></li>
            <li><SourceLink href={sources.ochi}>Ochi Design</SourceLink></li>
            <li><SourceLink href={sources.touchy}>Touchy Coffee</SourceLink></li>
            <li><SourceLink href={sources.mobbin}>Catálogo solar de Mobbin</SourceLink></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
