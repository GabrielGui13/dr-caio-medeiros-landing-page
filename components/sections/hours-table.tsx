export type HoursRow = { label: string; hours: React.ReactNode };

type HoursTableProps = {
  /** Descrição da tabela para leitores de tela */
  caption: string;
  rows: readonly HoursRow[];
};

/* Horário de atendimento: <table> de duas colunas (dia/forma × horário); empilha no celular */
export function HoursTable({ caption, rows }: HoursTableProps) {
  return (
    <table className="w-full border-collapse border-t border-primary text-left">
      <caption className="sr-only">{caption}</caption>
      <tbody>
        {rows.map((r) => (
          <tr
            key={r.label}
            className="grid gap-1 border-b border-border py-4 md:grid-cols-[280px_minmax(0,1fr)] md:gap-12"
          >
            <th scope="row" className="text-label-md text-primary md:pt-1">
              {r.label}
            </th>
            <td className="text-body-md text-on-surface-variant lg:text-body-lg">
              {r.hours}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
