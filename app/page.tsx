import Image from "next/image";
import Link from "next/link";
import { MarketCharts } from "./market-charts";
import { chapters, formatDuration, macro, metrics, sources } from "./radar-data";
import { SavingsCalculator } from "./savings-calculator";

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
              <p className="hero-label"><span /> Radar Económico Sectorial <span className="hero-divider" /> Corte: 2 dic. 2026</p>
              <h1 id="hero-title">Energía solar<br />en Colombia<span>.</span></h1>
              <p className="hero-summary">La generación crece. El reto es conectar, almacenar y financiar la energía que llega al sistema.</p>
              <div className="hero-actions">
                <Link href="/presentacion/1" className="button">Iniciar presentación <span aria-hidden="true">→</span></Link>
                <a href="#panorama" className="button button-outline">Ver el diagnóstico <span aria-hidden="true">↓</span></a>
              </div>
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
                <SourceLink href={sources.distributed}>Reglas de conexión y excedentes · CREG 174 y sus modificaciones</SourceLink></div>
              </article>
            </div>
            <dl className="actor-row">
              <div><dt>CREG</dt><dd>Regula el mercado.</dd></div>
              <div><dt>UPME</dt><dd>Planea la expansión energética.</dd></div>
              <div><dt>XM</dt><dd>Opera el SIN y administra el mercado mayorista.</dd></div>
              <div><dt>Operadores de red</dt><dd>Gestionan la conexión a las redes locales.</dd></div>
            </dl>
          </section>

          <section className="section" id="mercado">
            <SectionHeading number="02" label="Mercado e indicadores" title="Qué determina la competencia">
              La conexión a la red condiciona la entrada de los parques. En los techos, la reputación ayuda a distinguir a los instaladores.
            </SectionHeading>
            <div className="structure">
              <h3>Cómo compiten los proveedores</h3>
              <table>
                <thead><tr><th scope="col">Factor</th><th scope="col">Parques solares</th><th scope="col">Instalaciones en techos</th></tr></thead>
                <tbody>
                  <tr><th scope="row">Oferta</th><td>Desarrolladores con capacidad de movilizar capital y contratar energía, como Enel, Celsia y Atlas.</td><td>Instaladores e integradores locales compiten por cliente y zona de atención.</td></tr>
                  <tr><th scope="row">Entrada</th><td>Terreno, permisos, conexión y financiación condicionan la viabilidad.</td><td>Una instalación requiere menos capital. La conexión local y la conformidad técnica siguen siendo relevantes.</td></tr>
                  <tr><th scope="row">Diferenciación</th><td>El kWh es homogéneo. El perfil horario, el precio y las condiciones del PPA cambian su valor.</td><td>Importan el rendimiento previsto, la garantía, el mantenimiento y la reputación.</td></tr>
                </tbody>
              </table>
              <p>Seis agentes poseen el 72 % de la capacidad total del sistema, considerando todas las tecnologías. Para instalaciones, un estudio de la UPME de 2025 cita 148 empresas en un directorio sectorial. Ese listado permite aproximar el tamaño de la oferta cubierta por el directorio. <SourceLink href={sources.grid}>Superservicios · concentración</SourceLink> · <SourceLink href={sources.installers}>UPME · cadena de valor solar</SourceLink></p>
            </div>
            <div className="data-panel">
              <h3>Tres indicadores, tres trayectorias</h3>
              <MarketCharts />
              <p className="data-note">La capacidad efectiva mide potencia comercial, los registros miden adopción y el precio de bolsa mide el costo de transar electricidad en el mercado mayorista. Cada serie usa los cortes que publica su fuente.</p>
            </div>
          </section>
        </div>

        <section className="dark-section" id="inversion">
          <div className="shell section">
            <SectionHeading number="03" label="Decisiones intertemporales" title="Pagar hoy para ahorrar mañana">
              Un sistema solar concentra el desembolso al inicio. La decisión depende de cuánto valen hoy los ahorros futuros y de cuánto cuesta financiar la instalación.
            </SectionHeading>
            <div className="split"><div className="investment-copy"><h3>¿Cuándo conviene invertir?</h3><p>Con una inversión inicial hipotética de $44 millones COP y los ahorros netos del ejemplo, el proyecto crea valor al 8 % y lo pierde al 12,25 %. El hogar puede esperar, reducir el tamaño del sistema o buscar financiación más barata.</p></div><SavingsCalculator /></div>
          </div>
        </section>

        <div className="shell">
          <section className="section" id="riesgo">
            <SectionHeading number="04" label="Información e incertidumbre" title="Calidad difícil de observar, costos difíciles de prever">
              La información disponible y el riesgo que acepta cada actor cambian la decisión de inversión.
            </SectionHeading>
            <div className="comparison concepts">
              <article><h3>Información asimétrica</h3><dl>
                <div><dt>Selección adversa</dt><dd>Si las ofertas describen equipos y garantías con distinto detalle, el comprador puede elegir un sistema barato y difícil de reparar. Un proveedor de mayor calidad pierde ventas cuando el cliente desconoce esa diferencia.</dd></div>
                <div><dt>Riesgo moral</dt><dd>Después de cobrar, el proveedor puede postergar visitas difíciles de supervisar. Un plazo de respuesta escrito y una parte del pago contra entrega documentada alinean incentivos.</dd></div>
                <div><dt>Señalización y reputación</dt><dd>El hogar puede revisar la documentación de conformidad exigible por el RETIE, pedir referencias y comparar quién asume fallas y mantenimiento. Una garantía verificable ayuda a distinguir a los proveedores. <SourceLink href={sources.retie}>RETIE vigente · MinEnergía</SourceLink></dd></div>
              </dl></article>
              <article><h3>Elecciones bajo incertidumbre</h3><dl>
                <div><dt>Hogares y empresas</dt><dd>Una pyme con consumo diurno puede dimensionar sus paneles para desplazar compras a la red. Su exposición a la tarifa baja en las horas de autoconsumo. El consumo nocturno y la variación de la generación siguen afectando la factura.</dd></div>
                <div><dt>Generadoras</dt><dd>La planta Shangri-La (Tolima) firmó un PPA a 30 años con Isagen. Contratar parte de los ingresos reduce la exposición a la bolsa y facilita evaluar el crédito. La generación y las obligaciones de entrega siguen siendo relevantes. <SourceLink href={sources.atlas}>Atlas · caso Shangri-La</SourceLink></dd></div>
              </dl></article>
            </div>
          </section>

          <section className="section" id="macro">
            <SectionHeading number="05" label="Entorno macro" title="La financiación y el dólar mueven la inversión">
              La tasa de interés afecta el financiamiento. El tipo de cambio incide en el costo local de los equipos importados.
            </SectionHeading>
            <div className="macro-grid">
              <article><p className="macro-number">{macro.rate}</p><h3>Tasa de política monetaria</h3><p>Vigente desde el 3 de noviembre. El IPC anual fue de 6,30 % en octubre, frente a la meta de 3 %. Si el costo del crédito sube, aumenta la cuota del hogar y el parque necesita un mayor margen o un PPA más atractivo para justificar una inversión intensiva en capital.</p><SourceLink href={sources.rates}>Banco de la República</SourceLink><br /><SourceLink href={sources.inflation}>DANE · IPC</SourceLink></article>
              <article><p className="macro-number">{macro.exchangeDelta}</p><h3>Tipo de cambio</h3><p>La TRM promedio de los días calendario de noviembre pasó de {macro.exchangeBefore} por dólar en 2025 a {macro.exchangeAfter} en 2026. A precio externo constante, cada USD 1.000 en equipos costaría cerca de $430.000 COP menos antes de impuestos, fletes y coberturas.</p><SourceLink href={sources.exchange}>Superfinanciera · serie histórica de TRM</SourceLink></article>
            </div>
          </section>

          <section className="section" id="reto">
            <SectionHeading number="06" label="Reto y oportunidad" title="Conectar y vender energía cuando hace falta">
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
            <ol className="opportunities">
              <li><h4>Evaluar inversiones</h4><p>Pilotear una ficha de evaluación para pymes con perfiles de consumo, valor presente y crédito verde. Medir cuántos proyectos superan el umbral de rentabilidad.</p></li>
              <li><h4>Verificar instaladores</h4><p>Comparar instaladores con documentación técnica, referencias y plazos de garantía auditables. Medir el cumplimiento de visitas y garantías.</p></li>
              <li><h4>Conectar proyectos con capital</h4><p>Reunir a generadoras, desarrolladores de baterías y banca después de filtrar la conexión y el modelo de ingresos. Medir proyectos que llegan a evaluación crediticia.</p></li>
            </ol>
          </section>

          <section className="section guide" id="guion" aria-labelledby="guide-title">
            <div><h2 id="guide-title">Guía de exposición</h2><p>6 personas · 12 diapositivas · 9:30 min</p><Link href="/presentacion/1" className="button">Abrir modo exposición <span aria-hidden="true">→</span></Link></div>
            <ol>{chapters.map((chapter, index) => <li key={chapter.id}><a href={`#${chapter.id}`}><span>Persona {index + 1}</span><strong>{chapter.title}</strong><span className="slides">Diap. {chapter.start === chapter.end ? chapter.start : `${chapter.start}–${chapter.end}`}</span><time dateTime={`PT${chapter.seconds}S`}>{formatDuration(chapter.seconds)}</time><span aria-hidden="true">↗</span></a></li>)}</ol>
          </section>
        </div>
      </main>

      <footer className="site-footer"><div className="shell footer-inner">
        <div><Brand /><p>Desafío Radar Económico Sectorial<br />Universidad Icesi · Hub de Negocios</p></div>
        <details><summary>Fuentes y créditos</summary>
          <ul>
            <li><SourceLink href={sources.rooftopSeries}>Serie de techos solares · MinEnergía y UPME</SourceLink></li>
            <li><SourceLink href={sources.capacity2025}>Capacidad efectiva neta · XM, cierre 2025</SourceLink></li>
            <li><SourceLink href={sources.capacity2026}>Capacidad efectiva neta · XM, septiembre de 2026</SourceLink></li>
            <li><SourceLink href="https://unsplash.com/photos/solar-farm-in-green-agricultural-fields-i_mY2Y62vh0">Parque solar · James Smith / Unsplash</SourceLink></li>
            <li><SourceLink href="https://unsplash.com/photos/a-solar-panel-on-the-roof-of-a-house-U0ys6tX7UMU">Techo solar · Michael Roberts / Unsplash</SourceLink></li>
          </ul>
        </details>
        <details>
          <summary>Referencias de diseño</summary>
          <ul>
            <li><SourceLink href={sources.t1}>T1 Energy · jerarquía de cifras</SourceLink></li>
            <li><SourceLink href={sources.daylight}>Daylight · fotografía y lenguaje directo</SourceLink></li>
            <li><SourceLink href={sources.mobbin}>Selección solar en Mobbin</SourceLink></li>
          </ul>
        </details>
      </div></footer>
    </>
  );
}
