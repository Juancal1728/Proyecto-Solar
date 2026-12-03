import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { referenceGroups } from "@/data/radar.data";

export const metadata: Metadata = {
  title: "Referencias | Radar Solar",
  description: "Todas las fuentes de datos, estudios y referencias de diseño del Radar Económico Sectorial.",
};

const host = (href: string) => new URL(href).hostname.replace(/^www\./, "");

export default function ReferencesPage() {
  const total = new Set(referenceGroups.flatMap(({ items }) => items.map(({ href }) => href))).size;

  return (
    <div className="refs-page">
      <header className="shell refs-top">
        <Link className="brand" href="/">
          <Image src="/radar-solar-wordmark.svg" width={414} height={92} alt="Radar Solar, volver al informe" unoptimized />
        </Link>
        <Link className="refs-back" href="/">← Volver al informe</Link>
      </header>
      <main className="shell refs-main">
        <p className="mono-label">Referencias</p>
        <h1>Todas las fuentes del informe</h1>
        <p className="refs-lead">{total} referencias en {referenceGroups.length} grupos: datos oficiales, estudios académicos y referencias de diseño. Los enlaces abren la fuente original.</p>
        <nav className="refs-index" aria-label="Grupos de referencias">
          {referenceGroups.map(({ title }, i) => <a key={title} href={`#g${i}`}>{title}</a>)}
        </nav>
        <div className="refs-groups">
          {referenceGroups.map(({ title, note, items }, i) => (
            <section key={title} id={`g${i}`} className="refs-group" aria-labelledby={`g${i}-t`}>
              <div className="refs-group-head">
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h2 id={`g${i}-t`}>{title}</h2>
                  <p>{note}</p>
                </div>
              </div>
              <ul>
                {items.map(({ href, name }) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      <span>{name}</span>
                      <small>{host(href)} ↗</small>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="refs-note">Fotografías: Unsplash. Los supuestos del simulador (precios de compra y excedente, costo de los equipos) son del equipo y no vienen de estas fuentes.</p>
      </main>
    </div>
  );
}
