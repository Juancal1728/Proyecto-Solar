import Image from "next/image";
import { navigation } from "@/data/radar.data";
import { SectionNavigation } from "./section-navigation";

export function Brand() {
  return (
    <a className="brand" href="#inicio">
      <Image src="/radar-solar-wordmark.svg" width={414} height={92} alt="Radar Solar, inicio" unoptimized />
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <SectionNavigation chapters={navigation} />
      </div>
    </header>
  );
}
