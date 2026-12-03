import { macroDrivers } from "@/data/radar.data";
import { SourceNote } from "@/components/ui/source-note";
import { SectionHeading } from "@/components/ui/section-heading";

export function MacroSection() {
  return (
    <div className="section-tint">
      <section className="shell section chapter" id="macro" tabIndex={-1}>
        <SectionHeading chapterId="macro" label="Entorno macroeconómico" title="La tasa frena, el dólar ayuda">
          Escogimos las dos variables que más mueven al sector: la tasa de interés define cuánto cuesta financiar un proyecto que se paga al inicio, y el tipo de cambio define cuánto cuestan los equipos importados.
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
        <ul className="macro-links">
          <li><b>Tasa e incentivos.</b> Con la tasa en 12,25 %, el ahorro de dentro de años vale menos. Por eso pesa más el beneficio que llega al comprar (IVA excluido, aranceles exentos) que la deducción que se cobra en la renta durante años.</li>
          <li><b>Dólar y aranceles.</b> Los equipos son importados. El arancel en cero y el IVA excluido bajan su precio en pesos y compensan en parte un dólar más caro.</li>
          <li><b>Tasa y demanda.</b> Un crédito caro frena el panel y el carro eléctrico, pero la demanda de energía sigue creciendo. Esa diferencia empuja la bolsa.</li>
        </ul>
      </section>
    </div>
  );
}
