import { macroDrivers } from "@/data/radar.data";
import { SourceNote } from "@/components/ui/source-note";
import { SectionHeading } from "@/components/ui/section-heading";

export function MacroSection() {
  return (
    <div className="section-tint">
      <section className="shell section chapter" id="macro" tabIndex={-1}>
        <SectionHeading chapterId="macro" label="Entorno macroeconómico" title="La tasa frena, el dólar ayuda">
          Dos variables mueven al sector: la tasa de interés (cuesta financiar) y el dólar (cuestan los equipos).
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-2">
          {macroDrivers.map(({ value, title, body, effect, bars, src }, idx) => (
            (() => { const max = Math.max(...bars.map((b) => b.value)); return (
            <article key={title} className={`macro-card ${idx === 0 ? "macro-dark" : "macro-light"}`}>
              <p className="mono-label">{idx === 0 ? "Variable 1 · Costo del dinero" : "Variable 2 · Costo de los equipos"}</p>
              <p className="macro-number">{value}</p>
              <h3>{title}</h3>
              <p className="macro-effect">{effect}</p>
              <p>{body}</p>
              <ul className="macro-bars" aria-label={`Comparación: ${title}`}>
                {bars.map(({ label, value: v, text }) => (
                  <li key={label}>
                    <span className="chart-point"><span>{label}</span><strong>{text}</strong></span>
                    <span className="chart-track" aria-hidden="true"><span style={{ width: `${v / max * 100}%` }} /></span>
                  </li>
                ))}
              </ul>
              <SourceNote items={src} dark={idx === 0} />
            </article>
            ); })()
          ))}
        </div>
      </section>
    </div>
  );
}
