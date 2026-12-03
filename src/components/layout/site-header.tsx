import Image from "next/image";
import { navigation } from "@/data/radar.data";

export function Brand() {
  return (
    <a className="brand inline-flex items-center gap-2.5" href="#inicio">
      <Image src="/icon.svg" width={34} height={34} alt="" unoptimized />
      Radar Solar
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header" id="inicio">
      <div className="shell header-inner">
        <Brand />
        <nav className="site-nav" aria-label="Navegación principal">
          {navigation.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <a className="header-action" href="#fuentes">Fuentes <span aria-hidden="true">↓</span></a>
      </div>
    </header>
  );
}
