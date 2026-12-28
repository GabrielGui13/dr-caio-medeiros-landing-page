import { Icon, type IconName } from "@/components/ui/icon";
import { ImageSlot } from "@/components/ui/image-slot";
import type { ImageId } from "@/content/images";
import { cn } from "@/lib/utils";

/* `short`: no celular o Figma mostra só esta linha, sem título e descrição */
export type ServiceFeature = { title: string; text: string; short?: string };

type ServiceRowProps = {
  /** Âncora (ex.: "em-casa" para /servicos#em-casa) */
  id?: string;
  /** "summary": resumo da Início; "detail": linha completa de Serviços (ícone em caixa, lista, valor e nota) */
  variant?: "summary" | "detail";
  /** Foto à direita do texto no desktop (alterna entre linhas) */
  reverse?: boolean;
  image: ImageId;
  icon: IconName;
  title: string;
  /** Nível do título (padrão 3) */
  headingLevel?: 2 | 3;
  text: React.ReactNode;
  /** Lista de itens com ícone de check (variante detail) */
  features?: readonly ServiceFeature[];
  /** Valor, ex.: "R$ 000 por consulta" */
  price?: React.ReactNode;
  /** Selo ao lado do valor (variante summary) ou nota abaixo dele (variante detail) */
  note?: React.ReactNode;
  /** Botões (Button asChild) */
  actions?: React.ReactNode;
};

/*
 * Forma de atendimento: foto e texto lado a lado (alternando no desktop), empilhados no celular.
 * Use dentro de <ServiceList>.
 */
export function ServiceRow({
  id,
  variant = "summary",
  reverse,
  image,
  icon,
  title,
  headingLevel = 3,
  text,
  features,
  price,
  note,
  actions,
}: ServiceRowProps) {
  const Heading = `h${headingLevel}` as "h2" | "h3";
  const detail = variant === "detail";
  return (
    <article
      id={id}
      className={cn(
        "flex scroll-mt-32 flex-col border-b border-border",
        detail
          ? "gap-4 py-8 md:gap-6 last:border-b-0 lg:items-start lg:gap-20 lg:py-14"
          : "gap-6 py-8 lg:items-center lg:gap-16 lg:py-10",
        reverse ? "lg:flex-row-reverse" : "lg:flex-row",
      )}
    >
      <ImageSlot
        id={image}
        className={cn(
          "w-full shrink-0 md:aspect-[36/13] lg:w-[380px]",
          detail ? "xl:w-[480px]" : "xl:w-[420px]",
        )}
      />
      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col items-start",
          detail ? "gap-4 md:gap-6" : "gap-4",
        )}
      >
        <div className="flex items-center gap-3">
          {detail ? (
            <span className="flex size-12 shrink-0 items-center justify-center rounded bg-primary text-on-primary md:size-14">
              <Icon name={icon} className="size-6 md:size-7" />
            </span>
          ) : (
            <Icon name={icon} className="size-8 shrink-0 text-primary" />
          )}
          <Heading className="text-headline-lg-mobile text-primary lg:text-headline-lg">
            {title}
          </Heading>
        </div>
        <p className="text-body-md text-on-surface-variant lg:text-body-lg">{text}</p>

        {features && features.length > 0 && (
          <ul className="flex w-full flex-col gap-4">
            {features.map((f) => (
              <li key={f.title} className="flex gap-3">
                <Icon name="check-circle" className="size-6 shrink-0 text-secondary" />
                {f.short ? (
                  <>
                    <p className="text-body-md text-on-surface md:hidden">{f.short}</p>
                    <div className="hidden flex-col md:flex">
                      <p className="text-label-md text-on-surface">{f.title}</p>
                      <p className="text-body-md text-on-surface-variant">{f.text}</p>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col">
                    <p className="text-label-md text-on-surface">{f.title}</p>
                    <p className="text-body-md text-on-surface-variant">{f.text}</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}

        {price &&
          (detail ? (
            <div className="flex w-full flex-col gap-1 md:border-t md:border-border md:pt-4">
              <p className="text-label-lg text-on-surface md:text-label-md">{price}</p>
              {note && <p className="text-body-md text-on-surface-variant">{note}</p>}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <p className="text-label-lg text-on-surface">{price}</p>
              {note && (
                <p className="flex items-center gap-1.5 text-label-lg text-secondary">
                  <Icon name="check-circle" className="size-5" />
                  {note}
                </p>
              )}
            </div>
          ))}

        {actions && (
          <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:flex-wrap">
            {actions}
          </div>
        )}
      </div>
    </article>
  );
}

/* Moldura da lista de ServiceRow: filete azul-marinho no topo */
export function ServiceList({
  variant = "summary",
  className,
  children,
}: {
  variant?: "summary" | "detail";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "border-primary",
        variant === "detail" ? "border-t-2" : "border-t",
        className,
      )}
    >
      {children}
    </div>
  );
}
