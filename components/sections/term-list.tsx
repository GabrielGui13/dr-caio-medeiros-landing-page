export type Term = { term: string; description: string };

/* Lista de definições com réguas ("Como é a consulta"): termo à esquerda, descrição à direita */
export function TermList({ items }: { items: readonly Term[] }) {
  return (
    <dl className="border-t border-primary">
      {items.map((t) => (
        <div
          key={t.term}
          className="grid gap-2 border-b border-border py-6 md:grid-cols-[280px_minmax(0,1fr)] md:gap-12 lg:py-7"
        >
          <dt className="text-headline-md-mobile text-primary lg:text-headline-md">{t.term}</dt>
          <dd className="text-body-md text-on-surface-variant">{t.description}</dd>
        </div>
      ))}
    </dl>
  );
}
