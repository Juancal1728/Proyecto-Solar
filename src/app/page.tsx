import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { DecisionsSection } from "@/components/radar/decisions-section";
import { GridChallenge } from "@/components/radar/grid-challenge";
import { MacroSection } from "@/components/radar/macro-section";
import { MarketSection } from "@/components/radar/market-section";
import { RadarHero } from "@/components/radar/radar-hero";
import { SectorOverview } from "@/components/radar/sector-overview";

export default function Home() {
  return (
    <>
      <a className="skip" href="#contenido">Ir al contenido</a>
      <SiteHeader />
      <main id="contenido">
        <RadarHero />
        <SectorOverview />
        <MarketSection />
        <DecisionsSection />
        <MacroSection />
        <GridChallenge />
      </main>
      <SiteFooter />
    </>
  );
}
