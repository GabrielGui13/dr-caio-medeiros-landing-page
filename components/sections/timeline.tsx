import { cn } from "@/lib/utils";

export type TimelineItem = {
  /** Ano ou período (ex.: "2015 – 2021") */
  period: string;
  title: string;
  /** Instituição ou organização */
  place: string;
  /** Descrição (no celular o Figma mostra só período, título e instituição) */
  text: React.ReactNode;
};

type TimelineProps = {
  items: readonly TimelineItem[];
  className?: string;
};

/* Formação e experiência: lista ordenada com eixo vertical e marcadores quadrados */
export function Timeline({ items, className }: TimelineProps) {
  return (
    <ol className={cn("flex flex-col", className)}>
      {items.map((item, i) => (
        <li
          key={item.title}
          className="grid grid-cols-[16px_minmax(0,1fr)] gap-x-4 lg:grid-cols-[120px_16px_minmax(0,1fr)] lg:gap-x-8"
        >
          <p className="col-start-2 row-start-1 text-label-md whitespace-nowrap text-secondary lg:col-start-1 lg:pt-0.5 lg:text-label-lg">
            {item.period}
          </p>
          <span
            aria-hidden="true"
            className="col-start-1 row-span-2 row-start-1 flex flex-col items-center lg:col-start-2"
          >
            <span
              className={cn(
                "size-4 shrink-0 border-2 border-primary",
                i === 0 ? "bg-surface-container-lowest" : "bg-primary",
              )}
            />
            <span
              className={cn(
                "w-0.5 flex-1",
                i === items.length - 1 ? "bg-transparent" : "bg-primary",
              )}
            />
          </span>
          <div className="col-start-2 row-start-2 flex flex-col gap-0.5 pb-7 md:gap-1.5 md:pb-10 lg:col-start-3 lg:row-span-2 lg:row-start-1">
            <h3 className="text-label-lg text-primary md:text-headline-md-mobile lg:text-headline-md">
              {item.title}
            </h3>
            <p className="text-body-md text-on-surface-variant md:text-label-lg md:text-on-surface">
              {item.place}
            </p>
            <p className="hidden text-body-md text-on-surface-variant md:block">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
