import { hubOpportunities, sources } from "@/data/radar.data";
import { FeatureCard } from "@/components/ui/feature-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SourceLink } from "@/components/ui/source-link";

export function GridChallenge() {
  return (
    <section className="shell section chapter" id="reto" tabIndex={-1}>
      <SectionHeading label="Reto y oportunidad" title="Conectar y vender energía cuando hace falta">
        Cuando la producción solar coincide en las mismas horas y regiones, la capacidad de transmisión y almacenamiento determina cuánta energía puede aprovecharse.
      </SectionHeading>
      <div className="challenge">
        <div><p className="challenge-number">70 %</p><p>de la nueva capacidad solar examinada por Superservicios se concentra en el Caribe. El informe incluye proyectos aprobados hasta 2032.</p><SourceLink href={sources.grid}>Informe de generación eléctrica 2026</SourceLink></div>
        <ul>
          <li><strong>Monopolio natural.</strong> Duplicar redes cuesta mucho. Ampliar la infraestructura compartida requiere coordinar inversión, permisos y obras.</li>
          <li><strong>Costos hundidos e incertidumbre.</strong> Invertir en baterías exige capital difícil de recuperar y sus ingresos futuros dependen del mercado y la regulación. <SourceLink href={sources.regulation}>Resolución CREG 101 113</SourceLink></li>
          <li><strong>Efectos sobre la red.</strong> Los parques comparten capacidad de transporte. Una restricción puede atrasar la entrada o limitar la entrega en horas solares, lo que reduce el ingreso esperado. Al anochecer, una batería puede desplazar energía previamente almacenada.</li>
        </ul>
      </div>
      <p className="auction-note">La UPME publica capacidad indicativa por subestación para conexión temporal en 2026 y 2027. El tablero sirve para preseleccionar sitios. La disponibilidad efectiva depende de la evaluación formal. <SourceLink href={sources.connection}>Tablero de conexión de la UPME</SourceLink></p>
      <p className="auction-note">En julio de 2026, una subasta de largo plazo adjudicó 995 MW solares y cerca de 100 MW de potencia en baterías. La energía que se puede desplazar también depende de la duración del almacenamiento, medida en horas o MWh de energía disponible. <SourceLink href={sources.auction}>Ministerio de Minas y Energía</SourceLink></p>
      <h3 className="hub-heading">Tres oportunidades para el Hub de Negocios</h3>
      <div className="grid gap-5 md:grid-cols-3">
        {hubOpportunities.map(({ title, body }) => <FeatureCard key={title} title={title}><p>{body}</p></FeatureCard>)}
      </div>
    </section>
  );
}
