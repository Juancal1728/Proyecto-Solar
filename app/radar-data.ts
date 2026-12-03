export const sources = {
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
  daylight: "https://godaylight.com/",
};

export const chapters = [
  { id: "panorama", title: "Panorama", start: 1, end: 4, seconds: 90 },
  { id: "mercado", title: "Mercado", start: 5, end: 6, seconds: 105 },
  { id: "inversion", title: "Decisión de inversión", start: 7, end: 7, seconds: 70 },
  { id: "riesgo", title: "Calidad y riesgo", start: 8, end: 9, seconds: 110 },
  { id: "macro", title: "Entorno macro", start: 10, end: 10, seconds: 75 },
  { id: "reto", title: "Reto y oportunidad", start: 11, end: 12, seconds: 120 },
];

export const formatDuration = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

export const metrics = [
  {
    value: "2.590", unit: "MW", title: "Capacidad solar comercial", delta: "+62,5 % desde dic. 2025",
    chartTitle: "Potencia solar en operación comercial", chartUnit: "MW de capacidad efectiva neta",
    points: [{ label: "Dic. 2024", value: 1928.02 }, { label: "Dic. 2025", value: 1594.08 }, { label: "Sep. 2026", value: 2590.26 }],
    reading: "XM atribuye principalmente la caída de 2025 al retorno de 70 plantas al estado de pruebas. El rebote de 2026 parte de esa base reducida.",
    references: [{ href: sources.capacity2025, name: "XM · cierre de 2025" }, { href: sources.capacity2026, name: "XM · tercer trimestre de 2026" }],
  },
  {
    value: "24.447", unit: "", title: "Techos y sistemas registrados", delta: "Acumulado publicado en mayo de 2026",
    chartTitle: "Registros anuales de techos", chartUnit: "Nuevos registros por año",
    points: [{ label: "2023", value: 3301 }, { label: "2024", value: 5950 }, { label: "2025", value: 9360 }],
    reading: "Los registros de 2025 crecieron 57,3 % frente a 2024. El acumulado de 24.447 incluye techos y sistemas de autogeneración y generación distribuida.",
    references: [{ href: sources.rooftopSeries, name: "MinEnergía / UPME · serie anual" }, { href: sources.rooftops, name: "MinEnergía · acumulado" }],
  },
  {
    value: "615,5", unit: "COP/kWh", title: "Precio promedio de bolsa", delta: "+249,2 % frente a oct. 2025",
    chartTitle: "Precio mayorista de electricidad", chartUnit: "COP/kWh · promedio ponderado",
    points: [{ label: "Oct. 2025", value: 176.3 }, { label: "Sep. 2026", value: 691.5 }, { label: "Oct. 2026", value: 615.5 }],
    reading: "La bolsa bajó 11 % frente a septiembre pese al alza interanual. XM vincula el precio con recursos disponibles, combustibles y demanda. La tarifa final también incorpora otros cargos.",
    references: [{ href: sources.market, name: "XM · informe de octubre de 2026" }],
  },
];

export const macro = {
  rate: "12,25 %",
  exchangeDelta: "−11,4 %",
  exchangeBefore: "$3.786,18",
  exchangeAfter: "$3.355,76",
};
