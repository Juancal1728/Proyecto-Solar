import { macro, sources } from "../radar-data";

type Slide = {
  title: string;
  intro: string;
  seconds: number;
  points?: { title: string; detail: string }[];
  references?: { href: string; name: string }[];
};

export const slides: Slide[] = [
  {
    title: "Energía solar en Colombia",
    intro: "El crecimiento solar trae una decisión económica urgente: dónde conectar la capacidad y cómo financiar su entrega cuando el sistema la necesita.",
    seconds: 15,
  },
  {
    title: "De la expansión a la oportunidad",
    intro: "Cuatro preguntas guían el diagnóstico para el Hub de Negocios de la Universidad Icesi.",
    seconds: 10,
    points: [
      { title: "Mercado", detail: "¿Quién compite, por qué y con qué resultados?" },
      { title: "Microeconomía", detail: "¿Cuándo invertir, en quién confiar y cómo cubrir el riesgo?" },
      { title: "Entorno macro", detail: "¿Cómo cambian la tasa y el dólar la decisión?" },
      { title: "Reto y oportunidad", detail: "¿Qué impide entregar más energía y dónde puede intervenir el Hub?" },
    ],
  },
  {
    title: "Parques solares y techos",
    intro: "Los parques abastecen el sistema. Los autogeneradores producen para su propio consumo y pueden entregar excedentes según las reglas aplicables.",
    seconds: 30,
    points: [
      { title: "370 MWac", detail: "Capacidad efectiva de Guayepo I y II, en Atlántico." },
      { title: "24.447 registros", detail: "Techos y sistemas de autogeneración y generación distribuida, cifra publicada en mayo de 2026." },
    ],
    references: [{ href: sources.enel, name: "Enel · Guayepo" }, { href: sources.rooftops, name: "MinEnergía / UPME · registros" }],
  },
  {
    title: "Quién toma cada decisión",
    intro: "Las decisiones de firmas, compradores y operadores se cruzan en la conexión y en los contratos.",
    seconds: 35,
    points: [
      { title: "Generadoras", detail: "Eligen sitio, capacidad, financiación y cuánto vender por contrato o en bolsa." },
      { title: "Instaladores y clientes", detail: "Los instaladores compiten con precio y garantías. Hogares y pymes comparan cotizaciones y ahorro frente a comprar energía a la red." },
      { title: "CREG, UPME, XM y operadores locales", detail: "La CREG regula, la UPME planea, XM opera el sistema y administra el mercado, y los operadores de red tramitan conexiones locales." },
    ],
    references: [{ href: sources.distributed, name: "CREG · reglas de conexión local" }],
  },
  {
    title: "Dos formas de competir",
    intro: "En gran escala pesa el acceso a terreno, capital y red. En techos, la calidad del servicio va de la mano con el precio.",
    seconds: 50,
    points: [
      { title: "Parques", detail: "Una conexión viable y un PPA pueden definir la entrada. Seis agentes poseen el 72 % de la capacidad total del sistema, considerando todas las fuentes." },
      { title: "Techos", detail: "Un estudio de la UPME de 2025 cita 148 instaladoras en un directorio sectorial. La reputación, las garantías y el mantenimiento ayudan a captar clientes." },
    ],
    references: [{ href: sources.grid, name: "Superservicios · concentración" }, { href: sources.installers, name: "UPME · cadena de valor solar" }],
  },
  {
    title: "Tres indicadores, tres trayectorias",
    intro: "La capacidad comercial repuntó, crecieron los registros de techos y la electricidad en bolsa fue más cara que un año antes, aunque bajó frente a septiembre.",
    seconds: 55,
  },
  {
    title: "Pagar hoy para ahorrar mañana",
    intro: "Con el mismo sistema hipotético, una tasa de descuento más alta puede cambiar la decisión de instalar.",
    seconds: 70,
  },
  {
    title: "La calidad se comprueba antes y después",
    intro: "El comprador puede reducir la asimetría de información si compara evidencias y acuerda cómo se verificará el servicio.",
    seconds: 65,
    points: [
      { title: "Selección adversa", detail: "Si las cotizaciones ocultan diferencias de calidad, el precio bajo puede desplazar a instaladores con mejor servicio." },
      { title: "Riesgo moral", detail: "Una vez cobrado, el proveedor puede postergar el mantenimiento. Acordar plazos y entregables observables ayuda a alinear incentivos." },
      { title: "Señales y reputación", detail: "Revisar conformidad con el RETIE aplicable, garantías escritas y referencias verificables." },
    ],
    references: [{ href: sources.retie, name: "MinEnergía · RETIE" }],
  },
  {
    title: "Cómo cubrirse frente a la incertidumbre",
    intro: "El perfil de consumo y el contrato determinan cuánto riesgo puede reducir cada actor.",
    seconds: 45,
    points: [
      { title: "Una pyme", detail: "Compra menos energía de la red durante las horas en que autoconsume. Sigue expuesta a la tarifa para lo que compra de noche." },
      { title: "Un generador", detail: "Shangri-La, en Tolima, firmó un PPA de 30 años con Isagen. El contrato acota la exposición a la bolsa para la energía pactada." },
    ],
    references: [{ href: sources.atlas, name: "Atlas · caso Shangri-La" }],
  },
  {
    title: "Crédito y equipos importados",
    intro: "El costo de financiar el proyecto y el valor en pesos de los equipos afectan dos partes distintas de la inversión.",
    seconds: 75,
    points: [
      { title: macro.rate, detail: "Tasa de política vigente desde el 3 de noviembre de 2026. El IPC de octubre fue de 6,30 % anual. Si el crédito se encarece, aumenta la cuota y cae el valor presente de los ahorros." },
      { title: macro.exchangeDelta, detail: `Cambio interanual en la TRM promedio de noviembre: de ${macro.exchangeBefore} a ${macro.exchangeAfter} por dólar. A precio externo constante, reduce el costo en pesos de la parte importada.` },
    ],
    references: [{ href: sources.rates, name: "Banco de la República" }, { href: sources.inflation, name: "DANE · IPC" }, { href: sources.exchange, name: "Superfinanciera · TRM" }],
  },
  {
    title: "El cuello de botella está en la conexión",
    intro: "Superservicios ubica en el Caribe el 70 % de la nueva capacidad solar examinada. Si la red local se congestiona, se puede demorar la conexión o limitar la entrega.",
    seconds: 75,
    points: [
      { title: "Monopolio natural", detail: "Una red compartida aprovecha economías de escala. Permisos, coordinación y construcción hacen lenta su expansión." },
      { title: "Costos hundidos", detail: "Las inversiones en red y almacenamiento son difíciles de recuperar si cambian los ingresos o el cronograma." },
      { title: "Congestión compartida", detail: "Cada proyecto usa capacidad de la misma red. Una batería puede trasladar parte de la entrega a la noche si el proyecto tiene conexión viable." },
    ],
    references: [{ href: sources.grid, name: "Superservicios · concentración territorial" }, { href: sources.connection, name: "UPME · tablero de conexión" }, { href: sources.regulation, name: "CREG · almacenamiento" }],
  },
  {
    title: "Dónde puede aportar el Hub",
    intro: "El Hub puede ayudar a que hogares, pymes y desarrolladores pasen de una idea solar a una decisión financiable.",
    seconds: 45,
    points: [
      { title: "Evaluar", detail: "Piloto con pymes para comparar cotizaciones, valor presente y crédito verde." },
      { title: "Verificar", detail: "Red de instaladores con referencias, documentación y compromisos posventa comparables." },
      { title: "Conectar", detail: "Acercar proyectos con conexión evaluada a desarrolladores de baterías y financiadores." },
    ],
  },
];
