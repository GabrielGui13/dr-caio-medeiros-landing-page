import * as React from "react"

import { cn } from "@/lib/utils"
import { Icon } from "@/components/ui/icon"
import { FieldMessage, describedBy } from "@/components/ui/field-message"

type CheckboxProps = Omit<React.ComponentProps<"input">, "type" | "children"> & {
  /** Rótulo; pode conter link (ex.: <>Li e aceito a <a href="...">Política de Privacidade</a></>) */
  label: React.ReactNode
  hint?: React.ReactNode
  error?: React.ReactNode
  /** Classe do bloco externo */
  wrapperClassName?: string
}

/*
 * Caixa de seleção nativa (Figma: 28px, linha inteira clicável com 56px).
 * Funciona direto com react-hook-form: <Checkbox label="..." {...register("aceite")} />
 * Consentimentos (LGPD) começam SEMPRE desmarcados: não passe `defaultChecked`.
 */
function Checkbox({
  label,
  hint,
  error,
  wrapperClassName,
  id: idProp,
  className,
  disabled,
  ref,
  ...props
}: CheckboxProps) {
  const autoId = React.useId()
  const id = idProp ?? autoId
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const showError = Boolean(error)

  return (
    <div data-slot="checkbox" className={cn("flex flex-col", wrapperClassName)}>
      <label
        htmlFor={id}
        className={cn(
          "flex min-h-14 cursor-pointer items-center gap-4 text-body-md [&_a]:underline [&_a]:underline-offset-4",
          disabled ? "cursor-not-allowed text-on-disabled" : "text-on-surface"
        )}
      >
        <span className="relative size-7 shrink-0">
          <input
            ref={ref}
            id={id}
            type="checkbox"
            disabled={disabled}
            aria-invalid={showError || undefined}
            aria-describedby={describedBy(showError && errorId, Boolean(hint) && hintId)}
            className={cn(
              "peer block size-7 cursor-[inherit] appearance-none rounded border-2 border-outline bg-surface-container-lowest transition-colors checked:border-primary checked:bg-primary disabled:border-outline-variant disabled:bg-disabled disabled:checked:bg-disabled aria-invalid:border-error",
              className
            )}
            {...props}
          />
          <Icon
            name="check"
            className="pointer-events-none absolute inset-1 hidden size-5 text-on-primary peer-checked:block peer-disabled:text-on-disabled"
          />
        </span>
        <span className="min-w-0">{label}</span>
      </label>
      {hint ? (
        <FieldMessage id={hintId} className="pl-11">
          {hint}
        </FieldMessage>
      ) : null}
      {showError ? (
        <FieldMessage id={errorId} tone="error" className="pl-11">
          {error}
        </FieldMessage>
      ) : null}
    </div>
  )
}

export { Checkbox }
export type { CheckboxProps }
