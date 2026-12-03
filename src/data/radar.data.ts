const sources = {
  capacity2025: "https://www.xm.com.co/sites/default/files/documents/Informe%20operaci%C3%B3n%20y%20mercado%20XM%202025.pdf#page=37",
  capacity2026: "https://www.xm.com.co/noticias/9715-en-el-tercer-trimestre-del-2026-5-proyectos-de-transmision-y-42-de-generacion",
  rooftops: "https://www.minenergia.gov.co/es/sala-de-prensa/noticias-index/colombia-supera-los-24000-techos-solares-y-acelera-la-democratizacion-de-la-energia-limpia/",
  rooftopSeries: "https://www.minenergia.gov.co/documents/16120/presentacion-rendicion-cuentas-mme-2026.pdf#page=9",
  market: "https://www.xm.com.co/noticias/9773-informe-de-xm-sobre-las-variables-del-mercado-de-energia-en-octubre-de-2026",
  enel: "https://www.enelgreenpower.com/es/proyectos/operativos/parque-fotovoltaico-guayepo-1-2",
  celsia: "https://www.celsia.com/es/granjas-solares/",
  atlas: "https://atlasrenewableenergy.com/es/project/planta-solar-shangri-la/",
  rates: "https://www.banrep.gov.co/es/glosario/tasa-interes-politica-monetaria",
  inflation: "https://www.dane.gov.co/files/operaciones/IPC/oct2026/bol-IPC-oct2026.pdf",
  installers: "https://docs.upme.gov.co/SIMEC/SIMCO/Cifras-Sectoriales/EstudiosPublicaciones/Documento_Arenas_siliceas_ANM_MME_UPME_16-4-2025.pdf#page=161",
  exchange: "https://www.datos.gov.co/Econom-a-y-Finanzas/Tasa-de-Cambio-Representativa-del-Mercado-Historic/32sa-8pi3",
  grid: "https://www.superservicios.gov.co/Sala-de-prensa/noticias/superservicios-presenta-informe-sobre-concentracion-riesgos-y-transicion-energetica-en-la-generacion-electrica-del-pais",
  connection: "https://www.upme.gov.co/upme_noticias/capacidad-conexion-sin-2026-2027/",
  regulation: "https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_creg_101-113_2026.htm",
  distributed: "https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_creg_0174_2021.htm",
  retie: "https://www.minenergia.gov.co/es/misional/energia-electrica-2/reglamentos-tecnicos/reglamento-t%C3%A9cnico-de-instalaciones-el%C3%A9ctricas-retie/",
  auction: "https://www.minenergia.gov.co/es/sala-de-prensa/noticias-index/gobierno-cierra-historica-subasta-de-energias-limpias-y-deja-cerca-de-7-gigavatios-listos-para-garantizar-el-abastecimiento-electrico-de-la-proxima-decada/",
  mobbin: "https://mobbin.com/explore/sites/categories/solar-energy-website-design",
  t1: "https://t1energy.com/",
  ochi: "https://ochi.design/",
  touchy: "https://touchycoffee.com/",
  daylight: "https://godaylight.com/",
  enphase: "https://support.enphase.com/s/article/how-to-monitor-energy-data-in-the-enphase-app",
  teslaEnergy: "https://www.tesla.com/support/energy/powerwall/mobile-app/energy-data",
  residentialDemand: "https://www1.upme.gov.co/DemandayEficiencia/Documents/Informe_de_proyeccion_de_demanda_de_energia_electrica_y_potencia_maxima_Rev_dic2024.pdf#page=6",
  parkPhoto: "https://unsplash.com/photos/solar-farm-in-green-agricultural-fields-i_mY2Y62vh0",
  rooftopPhoto: "https://unsplash.com/photos/a-solar-panel-on-the-roof-of-a-house-U0ys6tX7UMU",
};

export const metrics = [
  {
    id: "capacidad-solar", value: "2.590", unit: "MW", title: "Capacidad solar comercial", delta: "+62,5 % desde dic. 2025",
    chartTitle: "Potencia solar en operación comercial", chartUnit: "MW de capacidad efectiva neta",
    points: [{ label: "Dic. 2024", value: 1928.02 }, { label: "Dic. 2025", value: 1594.08 }, { label: "Sep. 2026", value: 2590.26 }],
    reading: "XM atribuye principalmente la caída de 2025 al retorno de 70 plantas al estado de pruebas. El rebote de 2026 parte de esa base reducida.",
  },
  {
    id: "registro-techos", value: "24.447", unit: "", title: "Techos y sistemas registrados", delta: "Acumulado publicado en mayo de 2026",
    chartTitle: "Registros anuales de techos", chartUnit: "Nuevos registros por año",
    points: [{ label: "2023", value: 3301 }, { label: "2024", value: 5950 }, { label: "2025", value: 9360 }],
    reading: "Los registros de 2025 crecieron 57,3 % frente a 2024. El acumulado de 24.447 incluye techos y sistemas de autogeneración y generación distribuida.",
  },
  {
    id: "precio-bolsa", value: "615,5", unit: "COP/kWh", title: "Precio promedio de bolsa", delta: "+249,2 % frente a oct. 2025",
    chartTitle: "Precio mayorista de electricidad", chartUnit: "COP/kWh · promedio ponderado",
    points: [{ label: "Oct. 2025", value: 176.3 }, { label: "Sep. 2026", value: 691.5 }, { label: "Oct. 2026", value: 615.5 }],
    reading: "La bolsa bajó 11 % frente a septiembre pese al alza interanual. XM vincula el precio con recursos disponibles, combustibles y demanda. La tarifa final también incorpora otros cargos.",
  },
];

export const macro = {
  rate: "12,25 %",
  exchangeDelta: "−11,4 %",
  exchangeBefore: "$3.786,18",
  exchangeAfter: "$3.355,76",
};

export const navigation = [
  { id: "panorama", label: "Panorama" },
  { id: "mercado", label: "Mercado y datos" },
  { id: "inversion", label: "Inversión" },
  { id: "riesgo", label: "Calidad y riesgo" },
  { id: "macro", label: "Entorno macro" },
  { id: "reto", label: "Red eléctrica" },
  { id: "hub", label: "Oportunidad Hub" },
] as const;

export const marketSegments = [
  {
    title: "Generación a gran escala",
    image: "/solar-farm.jpg",
    imageAlt: "Vista aérea de hileras de paneles solares entre campos",
    body: "Los parques venden electricidad al Sistema Interconectado Nacional (SIN) en bolsa o mediante contratos de compraventa de energía (PPA). Desarrolladores como Enel y Celsia deciden dónde invertir, cómo financiarse y cuándo agregar baterías. Guayepo I y II, en Atlántico, tiene 370 MWac de capacidad efectiva. Celsia Solar Yumbo, en Valle del Cauca, reporta 9,8 MW de capacidad instalada.",
  },
  {
    title: "Autogeneración y generación distribuida",
    image: "/solar-roof.jpg",
    imageAlt: "Paneles fotovoltaicos sobre el techo de una vivienda",
    body: "Hogares, comercios e industrias comparan la inversión en paneles con el ahorro en su factura. Los instaladores compiten por precio, calidad del equipo y servicio posventa.",
  },
];

export const institutions = [
  { name: "CREG", role: "Regula el mercado." },
  { name: "UPME", role: "Planea la expansión energética." },
  { name: "XM", role: "Opera el SIN y administra el mercado mayorista." },
  { name: "Operadores de red", role: "Gestionan la conexión a las redes locales." },
];

export const marketStructure = [
  { factor: "Oferta", parks: "Desarrolladores con capacidad de movilizar capital y contratar energía, como Enel, Celsia y Atlas.", rooftops: "Instaladores e integradores compiten por cliente y zona de atención." },
  { factor: "Entrada", parks: "Terreno, permisos, conexión y financiación condicionan la viabilidad.", rooftops: "Una instalación requiere menos capital. La conexión local y la conformidad técnica siguen siendo relevantes." },
  { factor: "Diferenciación", parks: "El kWh es homogéneo. El perfil horario, el precio y las condiciones del PPA cambian su valor.", rooftops: "Importan el rendimiento previsto, la garantía, el mantenimiento y la reputación." },
];

export const riskCases = [
  {
    title: "Información asimétrica",
    points: [
      { title: "Selección adversa", body: "Si las cotizaciones describen los equipos y garantías con distinto detalle, el comprador puede elegir un sistema barato y difícil de reparar. Un proveedor de mayor calidad pierde ventas cuando el cliente desconoce esa diferencia." },
      { title: "Riesgo moral", body: "Después de cobrar, el proveedor puede postergar visitas difíciles de supervisar. Un plazo de respuesta escrito y una parte del pago contra entrega documentada alinean incentivos." },
      { title: "Señalización y reputación", body: "El hogar puede revisar la documentación de conformidad exigible por el RETIE, pedir referencias y comparar quién asume fallas y mantenimiento." },
    ],
  },
  {
    title: "Elecciones bajo incertidumbre",
    points: [
      { title: "Hogares y empresas", body: "Una pyme con consumo diurno puede dimensionar sus paneles para reducir compras a la red. El consumo nocturno y la variación de la generación siguen afectando la factura." },
      { title: "Generadoras", body: "La planta Shangri-La (Tolima) firmó un PPA a 30 años con Isagen. Contratar parte de los ingresos reduce la exposición a la bolsa. El costo de cumplir las obligaciones de entrega sigue dependiendo de la generación." },
    ],
  },
];

export const macroDrivers = [
  {
    value: macro.rate,
    title: "Tasa de política monetaria",
    body: "Vigente desde el 3 de noviembre. El IPC anual fue de 6,30 % en octubre, frente a la meta de 3 %. Si el costo del crédito sube, aumenta la cuota del hogar y el parque necesita un mayor margen o un PPA más atractivo para justificar una inversión intensiva en capital.",
  },
  {
    value: macro.exchangeDelta,
    title: "Tipo de cambio",
    body: `La TRM promedio de los días calendario de noviembre pasó de ${macro.exchangeBefore} por dólar en 2025 a ${macro.exchangeAfter} en 2026. A precio externo constante, cada USD 1.000 en equipos costaría cerca de $430.000 COP menos antes de impuestos, fletes y coberturas.`,
  },
];

export const hubOpportunities = [
  { title: "Simular antes de cotizar", body: "Empezar con hogares voluntarios en Cali. Cargar facturas y horarios de uso para comparar red, paneles y batería. Mostrar el ahorro esperado en pesos y cuánto tarda en recuperar la inversión." },
  { title: "Validar la casa con un instalador", body: "Usar el modelo de la vivienda para revisar ubicación, sombras y equipos. Pedir cotizaciones comparables con instalación, garantías, financiación y requisitos de conexión." },
  { title: "Medir resultados del piloto", body: "Comparar el ahorro estimado con las primeras facturas y registrar qué hogares piden cotización o financiación. Con mediciones de consumo, el modelo se puede calibrar como gemelo digital." },
];

export const referenceGroups = [
  {
    title: "Capacidad, techos y precio",
    items: [
      { href: sources.capacity2025, name: "XM · capacidad solar al cierre de 2025" },
      { href: sources.capacity2026, name: "XM · capacidad solar en septiembre de 2026" },
      { href: sources.rooftopSeries, name: "MinEnergía y UPME · registros anuales de techos solares" },
      { href: sources.rooftops, name: "MinEnergía · acumulado de techos y sistemas registrados" },
      { href: sources.market, name: "XM · precio mayorista de octubre de 2026" },
    ],
  },
  {
    title: "Mercado y proyectos",
    items: [
      { href: sources.grid, name: "Superservicios · generación eléctrica y concentración" },
      { href: sources.installers, name: "UPME · cadena de valor e instaladores solares" },
      { href: sources.residentialDemand, name: "UPME · consumo eléctrico residencial" },
      { href: sources.enel, name: "Enel · Guayepo I y II" },
      { href: sources.celsia, name: "Celsia · centrales solares, incluido Yumbo" },
      { href: sources.atlas, name: "Atlas · contrato de la planta Shangri-La" },
    ],
  },
  {
    title: "Crédito, inflación y dólar",
    items: [
      { href: sources.rates, name: "Banco de la República · tasa de política monetaria" },
      { href: sources.inflation, name: "DANE · IPC de octubre de 2026" },
      { href: sources.exchange, name: "Superfinanciera · serie histórica de TRM" },
    ],
  },
  {
    title: "Conexión, almacenamiento y calidad",
    items: [
      { href: sources.distributed, name: "CREG 174 de 2021 · conexión y excedentes" },
      { href: sources.regulation, name: "CREG 101 113 de 2026 · almacenamiento con baterías" },
      { href: sources.retie, name: "MinEnergía · Reglamento Técnico de Instalaciones Eléctricas (RETIE)" },
      { href: sources.connection, name: "UPME · capacidad indicativa por subestación" },
      { href: sources.auction, name: "MinEnergía · subasta de energías limpias" },
    ],
  },
  {
    title: "Fotografía y diseño",
    items: [
      { href: sources.parkPhoto, name: "James Smith · fotografía del parque solar" },
      { href: sources.rooftopPhoto, name: "Michael Roberts · fotografía del techo solar" },
      { href: sources.t1, name: "T1 Energy" },
      { href: sources.ochi, name: "Ochi Design" },
      { href: sources.touchy, name: "Touchy Coffee" },
      { href: sources.mobbin, name: "Mobbin · catálogo de sitios de energía solar" },
      { href: sources.daylight, name: "Daylight · explicar energía residencial" },
      { href: sources.enphase, name: "Enphase · visualización de consumo y generación" },
      { href: sources.teslaEnergy, name: "Tesla · desglose de flujos de energía" },
    ],
  },
];
