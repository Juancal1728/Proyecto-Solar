import { reportRoute } from "@/data/radar.data";

export function PresentationRoute() {
  return (
    <section className="shell route" aria-labelledby="route-title">
      <h2 id="route-title" className="route-title">Ruta de la presentación · 20 minutos sugeridos</h2>
      <ol>
        {reportRoute.map(({ id, block, detail, min }) => (
          <li key={block}>
            <a href={`#${id}`}>
              <span className="route-min">{min}</span>
              <strong>{block}</strong>
              <span>{detail}</span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
