export function SourceNote({ items, dark = false }: { items: { name: string; href: string }[]; dark?: boolean }) {
  return (
    <p className={`src-note${dark ? " is-dark" : ""}`}>
      <span>Fuente:</span>
      {items.map(({ name, href }) => (
        <a key={href} href={href} target="_blank" rel="noopener noreferrer">{name} <span aria-hidden="true">↗</span></a>
      ))}
    </p>
  );
}
