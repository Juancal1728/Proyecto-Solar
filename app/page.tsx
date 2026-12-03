import Image from "next/image";
import { SavingsCalculator } from "./savings-calculator";

const sources = {
  capacity: "https://otralectura.co/ediciones/2026-11-10-radar",
  rooftops: "https://petro.presidencia.gov.co/prensa/Paginas/Transicion-Energetica-Colombia-ya-supera-los-24000-techos-solares-instalados-para-generacion-de-energias-260513.aspx",
  rooftopSeries: "https://www.minenergia.gov.co/documents/16120/presentacion-rendicion-cuentas-mme-2026.pdf#page=9",
  market: "https://www.xm.com.co/noticias/9773-informe-de-xm-sobre-las-variables-del-mercado-de-energia-en-octubre-de-2026",
  enel: "https://www.enelgreenpower.com/es/proyectos/operativos/parque-fotovoltaico-guayepo-1-2",
  celsia: "https://www.celsia.com/es/granjas-solares/",
  rates: "https://www.banrep.gov.co/es/noticias/junta-directiva/minutas-banrep-octubre-2026",
  exchange: "https://www.datos.gov.co/Econom-a-y-Finanzas/Tasa-de-Cambio-Representativa-del-Mercado-Historic/32sa-8pi3",
  grid: "https://www.superservicios.gov.co/Sala-de-prensa/noticias/superservicios-presenta-informe-sobre-concentracion-riesgos-y-transicion-energetica-en-la-generacion-electrica-del-pais",
  regulation: "https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_creg_101-113_2026.htm",
  auction: "https://www.minenergia.gov.co/es/sala-de-prensa/noticias-index/gobierno-cierra-historica-subasta-de-energias-limpias-y-deja-cerca-de-7-gigavatios-listos-para-garantizar-el-abastecimiento-electrico-de-la-proxima-decada/",
};

const chapters = [
  { id: "panorama", title: "Panorama", slides: "1–4", duration: "1:30" },
  { id: "mercado", title: "Mercado", slides: "5–6", duration: "1:45" },
  { id: "inversion", title: "Decisión de inversión", slides: "7", duration: "1:10" },
  { id: "riesgo", title: "Calidad y riesgo", slides: "8–9", duration: "1:50" },
  { id: "macro", title: "Entorno macro", slides: "10", duration: "1:15" },
  { id: "reto", title: "Reto y oportunidad", slides: "11–12", duration: "2:00" },
];

const metrics = [
  { value: "2.590", unit: "MW", title: "Capacidad solar en operación", detail: "De 1.594 MW en dic. 2025 a 2.590 MW en sep. 2026, el 11,7 % de la capacidad efectiva del SIN.", delta: "+62,5 % en nueve meses", href: sources.capacity, source: "Datos de XM citados por Otra Lectura" },
  { value: "24.447", unit: "", title: "Techos y sistemas registrados", detail: "Más de 15.000 incorporados durante 2024 y 2025.", delta: "Corte de mayo de 2026", href: sources.rooftops, source: "Presidencia / UPME" },
  { value: "615,5", unit: "COP/kWh", title: "Precio promedio de bolsa", detail: "De 176,3 en oct. 2025 a 615,5 COP/kWh en oct. 2026.", delta: "+249,2 % interanual", href: sources.market, source: "XM" },
];

function Brand() {
  return <a className="brand" href="#inicio"><Image src="/icon.svg" width={34} height={34} alt="" unoptimized />Radar Solar</a>;
}

function SourceLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="source-link" href={href}>{children} <span aria-hidden="true">↗</span></a>;
}

function SectionHeading({ number, label, title, children }: { number: string; label: string; title: string; children: React.ReactNode }) {
  return <header className="section-heading">
    <p className="section-label"><span>{number}</span>{label}</p>
    <div><h2>{title}</h2><p>{children}</p></div>
  </header>;
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#contenido">Ir al contenido</a>
      <header className="site-header" id="inicio">
        <div className="shell header-inner">
          <Brand />
          <nav aria-label="Navegación principal">
            <a href="#panorama">Panorama</a><a href="#inversion">Microeconomía</a><a href="#macro">Entorno macro</a><a href="#reto">El reto</a>
          </nav>
          <a className="header-action" href="#guion">Guía de exposición <span aria-hidden="true">↓</span></a>
        </div>
      </header>

      <main id="contenido">
        <div className="shell">
          <section className="hero" aria-labelledby="hero-title">
            <Image src="/solar-farm.jpg" alt="" fill preload sizes="(max-width: 1290px) 95vw, 1250px" className="hero-image" />
            <div className="hero-content">
              <p className="hero-label"><span /> Radar Económico Sectorial <span className="hero-divider" /> Colombia, 2026</p>
              <h1 id="hero-title">Energía solar<br />en Colombia<span>.</span></h1>
              <p className="hero-summary">La generación crece. El reto es conectar, almacenar y financiar la energía que llega al sistema.</p>
              <a href="#panorama" className="button">Explorar el diagnóstico <span aria-hidden="true">↓</span></a>
            </div>
            <p className="hero-credit">Fotografía ilustrativa · James Smith</p>
          </section>

          <section className="snapshot" aria-label="Tres indicadores del sector">
            {metrics.map((metric) => <article key={metric.title}>
              <p className="metric-value">{metric.value} <small>{metric.unit}</small></p>
              <h2>{metric.title}</h2>
              <p>{metric.delta}</p>
            </article>)}
          </section>

          <section className="section" id="panorama">
            <SectionHeading number="01" label="Panorama" title="Dos mercados, distintas decisiones">
              Los parques solares abastecen al sistema eléctrico. La autogeneración cubre parte del consumo propio, mientras la generación distribuida abastece la red cerca de donde se usa la electricidad.
            </SectionHeading>
            <div className="market-grid">
              <article className="photo-card">
                <div className="photo"><Image src="/solar-farm.jpg" alt="Vista aérea de hileras de paneles solares entre campos" fill sizes="(max-width: 700px) 100vw, 600px" /></div>
                <div className="photo-body"><h3>Generación a gran escala</h3><p>Los parques venden electricidad al Sistema Interconectado Nacional (SIN) mediante contratos de compraventa de energía (PPA) o en bolsa. Desarrolladores como Enel y Celsia deciden dónde invertir, cómo financiarse y cuándo agregar baterías.</p>
                <SourceLink href={sources.enel}>Guayepo I y II, Atlántico · 370 MWac</SourceLink><br />
                <SourceLink href={sources.celsia}>Celsia Solar Yumbo, Valle del Cauca · 9,8 MW</SourceLink></div>
              </article>
              <article className="photo-card">
                <div className="photo"><Image src="/solar-roof.jpg" alt="Paneles fotovoltaicos sobre el techo de una vivienda" fill sizes="(max-width: 700px) 100vw, 600px" /></div>
                <div className="photo-body"><h3>Autogeneración y generación distribuida</h3><p>Hogares, comercios e industrias comparan la inversión en paneles con el ahorro en su factura. Los instaladores compiten en precio, calidad del equipo y servicio posventa.</p>
                <SourceLink href={sources.rooftops}>Registros de autogeneración y generación distribuida</SourceLink></div>
              </article>
            </div>
            <dl className="actor-row">
              <div><dt>CREG</dt><dd>Regula el mercado.</dd></div>
              <div><dt>UPME</dt><dd>Planea la expansión energética.</dd></div>
              <div><dt>XM</dt><dd>Opera el SIN y administra el mercado mayorista.</dd></div>
            </dl>
          </section>

          <section className="section" id="mercado">
            <SectionHeading number="02" label="Mercado e indicadores" title="Qué determina la competencia">
              La conexión a la red condiciona la entrada de los parques. En los techos, la reputación ayuda a distinguir a los instaladores.
            </SectionHeading>
            <div className="comparison">
              <article><h3>Gran escala</h3><p>Menos operadores pueden asumir el capital, los permisos y la conexión. La electricidad es un producto homogéneo. Las generadoras compiten por costos, contratos, financiación y acceso a la red.</p></article>
              <article><h3>Generación distribuida</h3><p>Las barreras de entrada son menores y hay más instaladores. Las garantías, las referencias y la capacidad de responder por fallas diferencian el servicio.</p></article>
            </div>
            <div className="data-panel">
              <h3>Evolución de los tres indicadores</h3>
              {metrics.map((metric) => <div className="data-row" key={metric.title}><strong>{metric.title}</strong><p>{metric.detail}</p><SourceLink href={metric.href}>{metric.source}</SourceLink></div>)}
              <p className="data-note">La bolsa cayó un 11 % frente a septiembre de 2026 y subió frente a octubre de 2025. XM asocia el precio con la disponibilidad de recursos, los combustibles y el consumo. La tarifa que paga un hogar también depende de otros componentes.</p>
            </div>
          </section>
        </div>

        <section className="dark-section" id="inversion">
          <div className="shell section">
            <SectionHeading number="03" label="Decisiones intertemporales" title="Pagar hoy para ahorrar mañana">
              Un sistema solar concentra el desembolso al inicio. El hogar compara el costo instalado con el valor presente de los ahorros futuros.
            </SectionHeading>
            <div className="split"><div className="investment-copy"><h3>¿Cuándo conviene invertir?</h3><p>Si el valor presente de los ahorros supera el costo total de instalación y mantenimiento, el proyecto genera valor bajo los supuestos usados. Al aumentar la tasa de descuento, baja el precio máximo que el hogar estaría dispuesto a pagar.</p></div><SavingsCalculator /></div>
          </div>
        </section>

        <div className="shell">
          <section className="section" id="riesgo">
            <SectionHeading number="04" label="Información e incertidumbre" title="Calidad difícil de observar, costos difíciles de prever">
              La información disponible y el riesgo que acepta cada actor cambian la decisión de inversión.
            </SectionHeading>
            <div className="comparison concepts">
              <article><h3>Información asimétrica</h3><dl>
                <div><dt>Selección adversa</dt><dd>Si el cliente solo compara el precio, es más difícil distinguir equipos duraderos y buenos instaladores antes de contratar.</dd></div>
                <div><dt>Riesgo moral</dt><dd>Después de cobrar, el proveedor puede tener menos incentivos para responder por fallas o hacer el mantenimiento pactado.</dd></div>
                <div><dt>Señalización y reputación</dt><dd>Verificar la conformidad con el RETIE cuando aplique, exigir garantías escritas y revisar proyectos previos ayuda a evaluar la calidad.</dd></div>
              </dl></article>
              <article><h3>Elecciones bajo incertidumbre</h3><dl>
                <div><dt>Hogares y empresas</dt><dd>Al producir parte de su consumo, reducen su exposición a aumentos de la tarifa en las horas en que generan.</dd></div>
                <div><dt>Generadoras</dt><dd>Un PPA de largo plazo puede estabilizar parte de los ingresos y facilitar el crédito. La cobertura depende del precio, el volumen y los términos contratados.</dd></div>
              </dl></article>
            </div>
          </section>

          <section className="section" id="macro">
            <SectionHeading number="05" label="Entorno macro" title="Crédito costoso, equipos más accesibles">
              La tasa de interés afecta el financiamiento. El tipo de cambio incide en el costo local de los equipos importados.
            </SectionHeading>
            <div className="macro-grid">
              <article><p className="macro-number">12,25 %</p><h3>Tasa de política monetaria</h3><p>El Banco de la República la mantuvo en octubre de 2026. Con una inflación anual de 6,3 % en septiembre frente a la meta de 3 %, el crédito seguía costoso. Eso puede reducir el valor presente del ahorro y elevar el rendimiento exigido a los parques.</p><SourceLink href={sources.rates}>Banco de la República · octubre de 2026</SourceLink></article>
              <article><p className="macro-number">−11,4 %</p><h3>Tipo de cambio</h3><p>La TRM promedio diaria de noviembre pasó de $3.786,18 por dólar en 2025 a $3.355,76 en 2026. Un peso más fuerte puede reducir el costo en pesos de paneles, inversores y baterías. Cuánto se refleja en el precio final depende del proveedor y del contrato.</p><SourceLink href={sources.exchange}>Superfinanciera · serie histórica de TRM</SourceLink></article>
            </div>
          </section>

          <section className="section" id="reto">
            <SectionHeading number="06" label="Reto y oportunidad" title="La red debe crecer al ritmo de la generación">
              Cuando la producción solar coincide en las mismas horas y regiones, la capacidad de transmisión y almacenamiento determina cuánta energía puede aprovecharse.
            </SectionHeading>
            <div className="challenge">
              <div><p className="challenge-number">70 %</p><p>de la nueva capacidad solar se concentra en el Caribe, según Superservicios.</p><SourceLink href={sources.grid}>Informe de generación eléctrica 2026</SourceLink></div>
              <ul>
                <li><strong>Monopolio natural.</strong> Duplicar redes cuesta mucho. Ampliar la infraestructura compartida requiere coordinar inversión, permisos y obras.</li>
                <li><strong>Costos hundidos e incertidumbre.</strong> Invertir en baterías exige capital difícil de recuperar y sus ingresos futuros dependen del mercado y la regulación. <SourceLink href={sources.regulation}>Resolución CREG 101 113</SourceLink></li>
                <li><strong>Efectos sobre la red.</strong> Los nuevos parques comparten capacidad de transporte. Sin ampliaciones, pueden aparecer cuellos de botella al mediodía, mientras cae la producción solar al anochecer.</li>
              </ul>
            </div>
            <p className="auction-note">En julio de 2026 se adjudicaron 995 MW de generación solar y cerca de 100 MW de baterías en una subasta de largo plazo. <SourceLink href={sources.auction}>Ministerio de Minas y Energía</SourceLink></p>
            <h3 className="hub-heading">Tres oportunidades para el Hub de Negocios</h3>
            <ol className="opportunities">
              <li><h4>Evaluar inversiones</h4><p>Asesorar a pymes y hogares con flujos de caja, valor presente y alternativas de crédito verde.</p></li>
              <li><h4>Verificar instaladores</h4><p>Crear una red con criterios verificables de calidad, garantías y referencias.</p></li>
              <li><h4>Conectar proyectos con capital</h4><p>Vincular a generadoras, desarrolladores de baterías y financiadores.</p></li>
            </ol>
          </section>

          <section className="section guide" id="guion" aria-labelledby="guide-title">
            <div><h2 id="guide-title">Guía de exposición</h2><p>6 personas · 12 diapositivas de referencia · 9:30 min</p></div>
            <ol>{chapters.map((chapter, index) => <li key={chapter.id}><a href={`#${chapter.id}`}><span>Persona {index + 1}</span><strong>{chapter.title}</strong><span className="slides">Diap. {chapter.slides}</span><time dateTime={`PT${chapter.duration.replace(":", "M")}S`}>{chapter.duration}</time><span aria-hidden="true">↗</span></a></li>)}</ol>
          </section>
        </div>
      </main>

      <footer className="site-footer"><div className="shell footer-inner">
        <div><Brand /><p>Desafío Radar Económico Sectorial<br />Universidad Icesi · Hub de Negocios</p></div>
        <details><summary>Fuentes y créditos</summary>
          <ul>
            <li><SourceLink href={sources.rooftopSeries}>Serie de techos solares · MinEnergía y UPME</SourceLink></li>
            <li><SourceLink href={sources.capacity}>Comparación de capacidad solar · Otra Lectura, con datos de XM</SourceLink></li>
            <li><SourceLink href="https://unsplash.com/photos/solar-farm-in-green-agricultural-fields-i_mY2Y62vh0">Parque solar · James Smith / Unsplash</SourceLink></li>
            <li><SourceLink href="https://unsplash.com/photos/a-solar-panel-on-the-roof-of-a-house-U0ys6tX7UMU">Techo solar · Michael Roberts / Unsplash</SourceLink></li>
          </ul>
        </details>
      </div></footer>
    </>
  );
}
