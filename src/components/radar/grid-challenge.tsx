import Image from "next/image";
import { challengeSteps } from "@/data/radar.data";
import { SectionHeading } from "@/components/ui/section-heading";

export function GridChallenge() {
  return (
    <section className="shell section chapter" id="reto" tabIndex={-1}>
      <SectionHeading chapterId="reto" label="El reto clave" title="Conectar, almacenar y financiar la energía solar">
        La generación solar crece más rápido que la red de transmisión y el almacenamiento. Por eso la capacidad nueva no siempre se convierte en energía entregada cuando el sistema la necesita.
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
          <div className="equipment-visual storage-render">
            <Image src="/solar-storage-cutout.webp" alt="Render de bancos de baterías junto a paneles fotovoltaicos" fill sizes="(max-width: 640px) 90vw, 460px" />
          </div>
        </div>
        <div>
          <h3 className="challenge-concepts">Conceptos de clase que lo explican</h3>
          <ul>
            <li><strong>Monopolio natural.</strong> Duplicar redes no tiene sentido económico, así que una sola red se amplía con obras lentas que requieren coordinar inversión, permisos y comunidades.</li>
            <li><strong>Costos hundidos e incertidumbre.</strong> Una batería o una línea es una inversión irreversible con ingresos inciertos. La Resolución CREG 101 113, publicada el 19 de junio de 2026, apenas abrió la puerta a las baterías en el sistema.</li>
            <li><strong>Externalidades de red.</strong> Cada parque nuevo usa capacidad de transporte compartida. Una restricción puede atrasar a otros proyectos o limitar su entrega en horas de sol.</li>
            <li><strong>Crédito caro.</strong> Con la tasa en 12,25 %, financiar redes, baterías y parques exige más rentabilidad.</li>
          </ul>
        </div>
      </div>
      <p className="auction-note">En julio de 2026, una subasta de largo plazo adjudicó 995 MW solares y cerca de 100 MW de potencia en baterías. La UPME publica capacidad indicativa por subestación para conexión en 2026 y 2027, pero la disponibilidad efectiva depende de la evaluación formal.</p>
      <a href="#hub" className="button justify-self-start">Ver la oportunidad para el Hub <span aria-hidden="true">↓</span></a>
    </section>
  );
}
