const concepts = [
  { t: "kW y kWh", d: "El kW es la fuerza, cuánto se usa en un instante. El kWh es lo gastado en una hora. La factura cobra kWh." },
  { t: "MW y GWh", d: "Mil kW son 1 MW. Mil MWh son 1 GWh. Así se mide el país." },
  { t: "Capacidad y energía", d: "Capacidad es lo que una planta podría dar. Energía es lo que de verdad entrega, y el sol solo sale de día." },
  { t: "Bolsa y contratos", d: "La bolsa fija el precio de cada hora y sube y baja. Los contratos fijan un precio por adelantado." },
  { t: "Energía firme", d: "La que se puede prometer aun en un verano seco. Si falta, la bolsa se encarece." },
  { t: "Excedente", d: "Lo que el techo genera y la casa no usa. Se entrega a la red y se paga a un precio menor al de compra." },
];

export function EnergyBasics() {
  return (
    <section className="shell section" id="conceptos" aria-labelledby="basics-title">
      <p className="mono-label">Antes de empezar</p>
      <h2 id="basics-title" className="syn-title">Seis ideas de energía para entender todo lo demás</h2>
      <ul className="basics-grid">
        {concepts.map(({ t, d }) => (
          <li key={t}><b>{t}</b><span>{d}</span></li>
        ))}
      </ul>
    </section>
  );
}
