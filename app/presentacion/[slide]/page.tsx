import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MarketCharts } from "../../market-charts";
import { chapters, formatDuration } from "../../radar-data";
import { SavingsCalculator } from "../../savings-calculator";
import { slides } from "../slides";
import { SlideKeys } from "./slide-keys";

type SlidePageProps = { params: Promise<{ slide: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return slides.map((_, index) => ({ slide: String(index + 1) }));
}

export async function generateMetadata({ params }: SlidePageProps): Promise<Metadata> {
  const { slide } = await params;
  const current = slides[Number(slide) - 1];
  return { title: current ? `${current.title} | Radar Solar` : "Presentación | Radar Solar" };
}

export default async function SlidePage({ params }: SlidePageProps) {
  const { slide } = await params;
  const number = Number(slide);
  const current = slides[number - 1];
  if (!current) notFound();
  const presenter = chapters.findIndex(({ start, end }) => number >= start && number <= end) + 1;
  const isCover = number === 1;

  return (
    <div className="presentation">
      <SlideKeys number={number} total={slides.length} />
      <div className="shell presentation-shell">
        <header className="presentation-header">
          <Link className="brand" href="/"><Image src="/icon.svg" width={34} height={34} alt="" unoptimized />Radar Solar</Link>
          <Link className="header-action" href="/#guion">Guía de exposición</Link>
        </header>

        <main className={isCover ? "slide-stage slide-cover" : "slide-stage"} aria-labelledby="slide-title">
          {isCover && <Image src="/solar-farm.jpg" alt="" fill preload sizes="(max-width: 1290px) 95vw, 1250px" className="hero-image" />}
          <div className="slide-meta">
            <span>Diapositiva {number} de {slides.length}</span>
            <span>Persona {presenter} · <time dateTime={`PT${current.seconds}S`}>{formatDuration(current.seconds)}</time></span>
          </div>
          <h1 id="slide-title">{current.title}</h1>
          <p className="slide-intro">{current.intro}</p>
          {isCover && <p className="slide-affiliation">Desafío Radar Económico Sectorial · Universidad Icesi</p>}
          {current.points && <dl className="slide-points">
            {current.points.map(({ title, detail }) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}
          </dl>}
          {number === 6 && <MarketCharts compact />}
          {number === 7 && <SavingsCalculator heading="h2" />}
          {current.references && <ul className="slide-references" aria-label="Fuentes de la diapositiva">
            {current.references.map(({ href, name }) => <li key={name}><a className="source-link" href={href}>{name} <span aria-hidden="true">↗</span></a></li>)}
          </ul>}
        </main>

        <nav className="slide-controls" aria-label="Navegación entre diapositivas">
          {number > 1 ? <Link className="header-action slide-previous" href={`/presentacion/${number - 1}`}><span aria-hidden="true">←</span> Anterior</Link> : <Link className="header-action slide-previous" href="/">Volver al diagnóstico</Link>}
          <details className="slide-index">
            <summary>Índice<span className="slide-key-hint"> · teclas ← →</span></summary>
            <ol>
              {slides.map(({ title }, index) => <li key={title}><Link aria-current={index + 1 === number ? "page" : undefined} href={`/presentacion/${index + 1}`}>{title}</Link></li>)}
            </ol>
          </details>
          {number < slides.length ? <Link className="button slide-next" href={`/presentacion/${number + 1}`}>Siguiente <span aria-hidden="true">→</span></Link> : <Link className="button slide-next" href="/#reto">Ver el diagnóstico</Link>}
        </nav>
      </div>
    </div>
  );
}
