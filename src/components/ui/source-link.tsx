import type { ReactNode } from "react";

export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="source-link" href={href}>{children} <span aria-hidden="true">↗</span></a>;
}
