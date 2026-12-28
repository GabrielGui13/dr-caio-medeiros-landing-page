import * as React from "react"

import { cn } from "@/lib/utils"
import { FieldMessage, describedBy } from "@/components/ui/field-message"

/* ---------- Grupo de cartões ---------- */

type RadioCardGroupProps = Omit<React.ComponentProps<"fieldset">, "children"> & {
  legend: React.ReactNode
  legendHidden?: boolean
  error?: React.ReactNode
  id?: string
  children: React.ReactNode
}

/* <fieldset>/<legend> que agrupa os cartões; erro do grupo via aria-describedby */
function RadioCardGroup({
  legend,
  legendHidden,
  error,
  id: idProp,
  className,
  children,
  ...props
}: RadioCardGroupProps) {
  const autoId = React.useId()
  const id = idProp ?? autoId
  const errorId = `${id}-error`

  return (
    <fieldset
      id={id}
      data-slot="radio-card-group"
      aria-describedby={describedBy(Boolean(error) && errorId)}
      className={cn("flex min-w-0 flex-col gap-4 border-0 p-0", className)}
      {...props}
    >
      <legend
        className={cn("mb-4 p-0 text-label-lg text-on-surface", legendHidden && "sr-only")}
      >
        {legend}
      </legend>
      {children}
      {error ? (
        <FieldMessage id={errorId} tone="error">
          {error}
        </FieldMessage>
      ) : null}
    </fieldset>
  )
}

/* ---------- Cartão ---------- */

type RadioCardProps = Omit<
  React.ComponentProps<"input">,
  "type" | "children" | "title"
> & {
  /** Ícone do selo (ex.: <Icon name="home" />) */
  icon: React.ReactNode
  title: string
  description: React.ReactNode
  /** Preço já pronto, ex.: "R$ 000 · consulta" (vem do conteúdo, não é calculado aqui) */
  price?: React.ReactNode
  /** Selo opcional (ex.: "Mais procurado") */
  badge?: React.ReactNode
  /** Classe do cartão (o <label>) */
  className?: string
  /** Classe do <input> */
  inputClassName?: string
}

/*
 * Cartão de escolha (Figma "Opção de atendimento"): o cartão inteiro é o <label> de um
 * <input type="radio"> nativo. Selecionado = borda 2px + selo azul + rádio preenchido
 * (não depende só de cor). Foco: anel global no cartão, via :has(:focus-visible).
 */
function RadioCard({
  icon,
  title,
  description,
  price,
  badge,
  className,
  inputClassName,
  id: idProp,
  disabled,
  ref,
  ...props
}: RadioCardProps) {
  const autoId = React.useId()
  const id = idProp ?? autoId
  const titleId = `${id}-title`
  const descId = `${id}-desc`

  return (
    <label
      htmlFor={id}
      data-slot="radio-card"
      className={cn(
        "group relative flex min-h-19 flex-wrap md:flex-nowrap w-full cursor-pointer items-center gap-4 rounded border border-outline bg-surface-container-lowest px-4 py-4 transition-colors md:gap-5 md:px-6 md:py-5",
        "hover:bg-surface-container-low",
        "has-checked:border-2 has-checked:border-primary has-checked:bg-surface-container-low has-checked:px-[15px] has-checked:py-[15px] md:has-checked:px-[23px] md:has-checked:py-[19px]",
        "has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus-ring",
        "has-disabled:cursor-not-allowed has-disabled:border-outline-variant has-disabled:bg-disabled has-disabled:text-on-disabled",
        className
      )}
    >
      <input
        ref={ref}
        id={id}
        type="radio"
        disabled={disabled}
        aria-labelledby={titleId}
        aria-describedby={describedBy(descId)}
        className={cn("peer sr-only", inputClassName)}
        {...props}
      />
      <span
        aria-hidden
        className="flex size-12 shrink-0 items-center justify-center rounded bg-surface-container text-primary group-has-checked:bg-primary group-has-checked:text-on-primary md:size-14 [&_svg]:size-6 md:[&_svg]:size-7"
      >
        {icon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span
          id={titleId}
          className="text-label-lg text-primary md:text-headline-md"
        >
          {title}
        </span>
        <span id={descId} className="text-body-sm text-on-surface-variant md:text-body-md group-has-disabled:text-on-disabled">
          {description}
        </span>
        {badge ? (
          <span className="mt-1 w-fit rounded-sm bg-secondary-container px-2 py-0.5 text-label-md text-on-secondary-container">
            {badge}
          </span>
        ) : null}
      </span>
      {price ? (
        <span className="order-last w-full pl-16 text-label-lg text-on-surface md:order-none md:w-auto md:shrink-0 md:pl-0 md:whitespace-nowrap group-has-disabled:text-on-disabled">
          {price}
        </span>
      ) : null}
      <span
        aria-hidden
        className="flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-outline bg-surface-container-lowest group-has-checked:border-primary group-has-disabled:border-outline-variant group-has-disabled:bg-disabled"
      >
        <span className="hidden size-3.5 rounded-full bg-primary group-has-checked:block" />
      </span>
    </label>
  )
}

export { RadioCard, RadioCardGroup }
export type { RadioCardProps, RadioCardGroupProps }
