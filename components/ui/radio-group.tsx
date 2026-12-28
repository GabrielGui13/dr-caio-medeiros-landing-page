import * as React from "react"

import { cn } from "@/lib/utils"
import { FieldMessage, describedBy } from "@/components/ui/field-message"

/* ---------- Radio ---------- */

type RadioProps = Omit<React.ComponentProps<"input">, "type" | "children"> & {
  label: React.ReactNode
  hint?: React.ReactNode
  wrapperClassName?: string
}

/*
 * Rádio nativo (Figma: círculo de 28px, linha inteira com 56px).
 * Use dentro de <RadioGroup> (mesmo `name` em todos). Com react-hook-form:
 * <Radio value="a" label="..." {...register("tipo")} />
 */
function Radio({
  label,
  hint,
  wrapperClassName,
  id: idProp,
  className,
  disabled,
  ref,
  "aria-describedby": ariaDescribedBy,
  ...props
}: RadioProps) {
  const autoId = React.useId()
  const id = idProp ?? autoId
  const hintId = `${id}-hint`

  return (
    <div data-slot="radio" className={cn("flex flex-col", wrapperClassName)}>
      <label
        htmlFor={id}
        className={cn(
          "flex min-h-14 cursor-pointer items-center gap-4 text-body-md",
          disabled ? "cursor-not-allowed text-on-disabled" : "text-on-surface"
        )}
      >
        <span className="relative size-7 shrink-0">
          <input
            ref={ref}
            id={id}
            type="radio"
            disabled={disabled}
            aria-describedby={describedBy(Boolean(hint) && hintId, ariaDescribedBy)}
            className={cn(
              "peer block size-7 cursor-[inherit] appearance-none rounded-full border-2 border-outline bg-surface-container-lowest transition-colors checked:border-primary disabled:border-outline-variant disabled:bg-disabled aria-invalid:border-error",
              className
            )}
            {...props}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-2 hidden rounded-full bg-primary peer-checked:block peer-disabled:bg-on-disabled"
          />
        </span>
        <span className="min-w-0">{label}</span>
      </label>
      {hint ? (
        <FieldMessage id={hintId} className="pl-11">
          {hint}
        </FieldMessage>
      ) : null}
    </div>
  )
}

/* ---------- Grupo ---------- */

type RadioGroupProps = Omit<React.ComponentProps<"fieldset">, "children"> & {
  /** Pergunta do grupo (vira o <legend>) */
  legend: React.ReactNode
  /** Esconde a legenda visualmente, mantendo-a para leitores de tela */
  legendHidden?: boolean
  hint?: React.ReactNode
  error?: React.ReactNode
  /** Necessário para os ids de ajuda/erro (aria-describedby do fieldset) */
  id?: string
  children: React.ReactNode
}

/*
 * <fieldset>/<legend> com erro do grupo ligado por aria-describedby.
 * <RadioGroup legend="Quem vai ser atendido?" error={...}><Radio name="quem" value="eu" label="Eu mesmo(a)" />...</RadioGroup>
 */
function RadioGroup({
  legend,
  legendHidden,
  hint,
  error,
  id: idProp,
  className,
  children,
  ...props
}: RadioGroupProps) {
  const autoId = React.useId()
  const id = idProp ?? autoId
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const showError = Boolean(error)

  return (
    <fieldset
      id={id}
      data-slot="radio-group"
      aria-describedby={describedBy(showError && errorId, Boolean(hint) && hintId)}
      className={cn("flex min-w-0 flex-col gap-2 border-0 p-0", className)}
      {...props}
    >
      <legend
        className={cn(
          "mb-2 p-0 text-label-lg text-on-surface",
          legendHidden && "sr-only"
        )}
      >
        {legend}
      </legend>
      {hint ? <FieldMessage id={hintId}>{hint}</FieldMessage> : null}
      <div className="flex flex-col">{children}</div>
      {showError ? (
        <FieldMessage id={errorId} tone="error">
          {error}
        </FieldMessage>
      ) : null}
    </fieldset>
  )
}

export { Radio, RadioGroup }
export type { RadioProps, RadioGroupProps }
