import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ChapterMotion } from "@/components/radar/chapter-motion";
import { RiskSection } from "@/components/radar/risk-section";
import { DecisionsSection } from "@/components/radar/decisions-section";
import { HubOpportunity } from "@/components/radar/hub-opportunity";
import { GridChallenge } from "@/components/radar/grid-challenge";
import { MacroSection } from "@/components/radar/macro-section";
import { MarketSection } from "@/components/radar/market-section";
import { DemandGrowth } from "@/components/radar/demand-growth";
import { BackupSection } from "@/components/radar/backup-section";
import { EconomicMap } from "@/components/radar/economic-map";
import { PresentationRoute } from "@/components/radar/presentation-route";
import { PriceFormation } from "@/components/radar/price-formation";
import { RadarHero } from "@/components/radar/radar-hero";
import { SectorOverview } from "@/components/radar/sector-overview";

export default function Home() {
  return (
    <div id="inicio">
      <a className="skip" href="#contenido">Ir al contenido</a>
      <SiteHeader />
      <main id="contenido" tabIndex={-1}>
        <ChapterMotion />
        <RadarHero />
        <PresentationRoute />
        <SectorOverview />
        <MarketSection />
        <DemandGrowth />
        <PriceFormation />
        <DecisionsSection />
        <RiskSection />
        <MacroSection />
        <GridChallenge />
        <BackupSection />
        <EconomicMap />
        <HubOpportunity />
      </main>
      <SiteFooter />
    </div>
  );
}
