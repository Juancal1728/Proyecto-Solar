import Image from "next/image";
import { navigation } from "@/data/radar.data";
import { SectionNavigation } from "./section-navigation";

export function Brand() {
  return (
    <a className="brand inline-flex items-center gap-2.5" href="#inicio">
      <Image src="/radar-solar.svg" width={38} height={38} alt="" unoptimized />
      Radar Solar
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
