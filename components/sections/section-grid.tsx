import { cn } from "@/lib/utils";

type SectionGridProps = {
  /** Âncora da seção; também gera o id do título (`${id}-titulo`) */
  id?: string;
  /** Elemento externo: "section" (padrão, com aria-labelledby) ou "div" */
  as?: "section" | "div";
  title: React.ReactNode;
  /** Nível do título (padrão 2) */
  headingLevel?: 2 | 3;
  /** Texto de apoio abaixo do título */
  intro?: React.ReactNode;
  /** Classes do texto de apoio (ex.: "hidden md:block" para só aparecer a partir de md) */
  introClassName?: string;
  /** Classes do título (ex.: "max-lg:sr-only" para ocultá-lo só visualmente no celular) */
  titleClassName?: string;
  /** Fundo da faixa */
  tone?: "default" | "low" | "lowest";
  className?: string;
  /** Conteúdo da coluna da direita */
  children: React.ReactNode;
};

const tones = {
  default: "",
  low: "bg-surface-container-low",
  lowest: "bg-surface-container-lowest",
} as const;

/*
 * Grade de 2 colunas do DS (Figma "Grade"): título à esquerda (360px) e conteúdo à direita
 * (792px), com 96px entre elas. Empilha abaixo de lg.
 */
export function SectionGrid({
  id,
  as: Tag = "section",
  title,
  headingLevel = 2,
  intro,
  introClassName,
  titleClassName,
  tone = "default",
  className,
  children,
}: SectionGridProps) {
  const Heading = `h${headingLevel}` as "h2" | "h3";
  const titleId = id ? `${id}-titulo` : undefined;
  return (
    <Tag
      id={id}
      aria-labelledby={Tag === "section" ? titleId : undefined}
      className={cn("scroll-mt-28", tones[tone], className)}
    >
      <div className="mx-auto grid max-w-[1440px] gap-8 px-6 py-12 md:px-8 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-x-12 lg:px-24 lg:py-24 xl:gap-x-24">
        <div className="flex flex-col gap-3 lg:self-start">
          <Heading
            id={titleId}
            className={cn(
              "text-headline-lg-mobile text-primary lg:text-headline-lg",
              titleClassName,
            )}
          >
            {title}
          </Heading>
          {intro && (
            <p className={cn("text-body-md text-on-surface-variant", introClassName)}>{intro}</p>
          )}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </Tag>
  );
}
