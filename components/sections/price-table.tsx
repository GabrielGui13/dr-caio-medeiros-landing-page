import { cn } from "@/lib/utils";

export type PriceRow = {
  label: string;
  /** Uma célula por coluna, na mesma ordem de `columns` */
  cells: readonly React.ReactNode[];
};

type PriceTableProps = {
  /** Descrição da tabela para leitores de tela */
  caption: string;
  /** Nomes das colunas (formas de atendimento) */
  columns: readonly string[];
  rows: readonly PriceRow[];
  className?: string;
};

/*
 * Valores e pagamento. Desktop: <table> (colunas = formas de atendimento).
 * Celular (Figma 24:664): um bloco por forma de atendimento, com <dl> de rótulo e valor.
 */
export function PriceTable({ caption, columns, rows, className }: PriceTableProps) {
  return (
    <div className={className}>
      <table className="hidden w-full table-fixed border-collapse text-left lg:table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b-2 border-primary">
            <td className="w-[180px] py-4 pr-6" />
            {columns.map((c) => (
              <th
                key={c}
                scope="col"
                className="py-4 pr-6 text-label-lg text-primary"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-border align-top">
              <th scope="row" className="w-[180px] py-5 pr-6 text-label-lg text-on-surface">
                {r.label}
              </th>
              {r.cells.map((cell, i) => (
                <td key={columns[i]} className="py-5 pr-6 text-body-md text-on-surface">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex flex-col gap-8 lg:hidden">
        {columns.map((c, i) => (
          <section key={c} aria-label={c}>
            <h3 className="border-b border-primary pb-3 text-headline-md-mobile text-primary">
              {c}
            </h3>
            <dl>
              {rows.map((r) => (
                <div
                  key={r.label}
                  className={cn(
                    "grid grid-cols-[110px_minmax(0,1fr)] gap-x-4 border-b border-border py-3",
                  )}
                >
                  <dt className="text-label-md text-primary">{r.label}</dt>
                  <dd className="text-body-md text-on-surface">{r.cells[i]}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
