const rows = [
  { kind: "Micro", concept: "Decisiones intertemporales", href: "#inversion", case: "Pagar hoy para ahorrar durante 25 años: la tasa de descuento decide si el proyecto crea valor.", app: "Costo efectivo y años de recuperación" },
  { kind: "Micro", concept: "Incentivos como subsidio", href: "#inversion", case: "La deducción baja el precio efectivo (17,5 % en el ejemplo) y puede volver rentable un proyecto que no lo era.", app: "Pestaña Ayudas: qué incentivos le tocan a cada hogar" },
  { kind: "Micro", concept: "Demanda y bienes complementarios", href: "#demanda", case: "El carro eléctrico y el panel se potencian: cargar con sol cuesta menos que cargar de noche.", app: "Pestaña Carro: la mejor hora para cargar" },
  { kind: "Micro", concept: "Información asimétrica", href: "#riesgo", case: "El cliente no distingue al buen instalador, y los malos expulsan a los buenos del mercado.", app: "Instaladores verificados con garantía" },
  { kind: "Micro", concept: "Monopolio natural y costos hundidos", href: "#reto", case: "La red y las baterías son inversiones irreversibles y lentas que no se pueden duplicar.", app: "Conectar generación, baterías y capital" },
  { kind: "Micro", concept: "Riesgo y seguro", href: "#respaldo", case: "La batería es un seguro contra cortes: se paga una prima para proteger lo que más importa.", app: "Pestaña Respaldo: qué mantener encendido" },
  { kind: "Micro", concept: "Efectos de red", href: "#hub", case: "Cuantos más hogares venden juntos, más fuerza tiene el bloque frente a un generador grande.", app: "Venta en bloque con vecinos" },
  { kind: "Macro", concept: "Tasa de interés", href: "#macro", case: "En 12,25 % el crédito es caro y el ahorro futuro vale menos.", app: "Cuota, valor presente y recuperación" },
  { kind: "Macro", concept: "Tipo de cambio", href: "#macro", case: "Los equipos son importados: el dólar y los aranceles mueven su precio en pesos.", app: "Cotizaciones comparables" },
];

export function EconomicMap() {
  return (
    <section className="shell section" id="sintesis" aria-labelledby="sintesis-title">
      <p className="mono-label">Lo que aplicamos del curso</p>
      <h2 id="sintesis-title" className="syn-title">Del concepto económico a lo que hace la app</h2>
      <p className="syn-lead">Siete conceptos de microeconomía y dos variables macro explican el caso. Cada uno se vuelve una función concreta del Hub.</p>
      <div className="syn-grid">
        {rows.map(({ kind, concept, href, case: c, app }) => (
          <article key={concept} className="syn-card" data-kind={kind}>
            <span className="syn-kind">{kind}</span>
            <h3>{concept}</h3>
            <p>{c}</p>
            <p className="syn-app"><b>En la app:</b> {app}</p>
            <a href={href}>Ver en el informe <span aria-hidden="true">→</span></a>
          </article>
        ))}
      </div>
    </section>
  );
}
