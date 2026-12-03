import Image from "next/image";
import { challengeSteps } from "@/data/radar.data";
import { SourceNote } from "@/components/ui/source-note";
import { sources } from "@/data/radar.data";
import { SectionHeading } from "@/components/ui/section-heading";

export function GridChallenge() {
  return (
    <section className="shell section chapter" id="reto" tabIndex={-1}>
      <SectionHeading chapterId="reto" label="El reto clave" title="Conectar, almacenar y financiar la energía solar">
        La solar crece más rápido que la red y el almacenamiento, y no toda llega a quien la necesita.
      </SectionHeading>
      <ol className="challenge-steps">
        {challengeSteps.map(({ label, body }, index) => (
          <li key={label}>
            <span aria-hidden="true">{index + 1}</span>
            <h3>{label}</h3>
            <p>{body}</p>
          </li>
        ))}
      </ol>
      <div className="challenge">
        <div>
          <p className="challenge-number">70 %</p>
          <p>de la nueva capacidad solar examinada por Superservicios se concentra en el Caribe. El informe incluye proyectos aprobados hasta 2032.</p>
          <SourceNote items={[{ name: "Superservicios · informe de concentración y transición", href: sources.grid }]} />
          <div className="equipment-visual storage-render">
            <Image src="/solar-storage-cutout.webp" alt="Render de bancos de baterías junto a paneles fotovoltaicos" fill sizes="(max-width: 640px) 90vw, 460px" />
          </div>
        </div>
        <div>
          <h3 className="challenge-concepts">Conceptos de clase que lo explican</h3>
          <ul className="challenge-chips">
            {["Monopolio natural", "Costos hundidos", "Externalidades de red", "Demanda que crece", "Incentivos", "Crédito caro"].map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </div>
      <p className="auction-note">En julio de 2026, una subasta de largo plazo adjudicó 995 MW solares y cerca de 100 MW de potencia en baterías. La UPME publica capacidad indicativa por subestación para conexión en 2026 y 2027, pero la disponibilidad efectiva depende de la evaluación formal.</p>
      <SourceNote items={[{ name: "MinEnergía · subasta", href: sources.auction }, { name: "UPME · capacidad de conexión", href: sources.connection }, { name: "CREG 101 113 de 2026", href: sources.regulation }, { name: "Portafolio · proyectos atrasados", href: sources.delays }]} />
      <a href="#hub" className="button justify-self-start">Ver la oportunidad para el Hub <span aria-hidden="true">↓</span></a>
    </section>
  );
}
