import { cn } from "@/lib/utils";

export type NumberedStep = { title: string; text: string };

type NumberedStepsProps = {
  items: readonly NumberedStep[];
  /** Nível dos títulos dos passos (padrão 3) */
  headingLevel?: 3 | 4;
  className?: string;
};

/* Passos numerados (<ol>): em coluna no celular, em linha com divisórias no desktop */
export function NumberedSteps({
  items,
  headingLevel = 3,
  className,
}: NumberedStepsProps) {
  const Heading = `h${headingLevel}` as "h3" | "h4";
  return (
    <ol className={cn("flex w-full list-none flex-col lg:flex-row", className)}>
      {items.map((item, i) => (
        <li
          key={item.title}
          className="flex gap-5 border-t border-border py-6 first:border-t-0 first:pt-0 lg:flex-1 lg:flex-col lg:gap-3 lg:border-t-0 lg:px-10 lg:py-0 lg:first:pl-0 lg:[&:not(:first-child)]:border-l"
        >
          <span
            aria-hidden="true"
            className="w-10 shrink-0 text-5xl leading-none font-bold text-secondary lg:w-auto lg:text-[64px]"
          >
            {i + 1}
          </span>
          <div className="flex flex-col gap-2 lg:gap-3">
            <Heading className="text-label-lg text-primary lg:text-headline-md">
              {item.title}
            </Heading>
            <p className="text-body-md text-on-surface-variant">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
