import * as React from "react"

import { cn } from "@/lib/utils"
import { FieldMessage, describedBy } from "@/components/ui/field-message"

/* Caixa do campo (Figma "Campo de texto"): 56px / 120px, borda 1px outline; foco e erro = 2px */
const controlClasses =
  "block w-full min-w-0 rounded border border-outline bg-surface-container-lowest px-4 text-body-md text-on-surface transition-colors placeholder:text-placeholder focus-visible:border-primary focus-visible:inset-ring-1 focus-visible:inset-ring-primary disabled:cursor-not-allowed disabled:border-outline-variant disabled:bg-disabled disabled:text-on-disabled disabled:inset-ring-0 aria-invalid:border-error aria-invalid:inset-ring-1 aria-invalid:inset-ring-error"

type FieldProps = {
  /** Rótulo sempre visível (nunca só placeholder) */
  label: React.ReactNode
  /** Texto de ajuda abaixo do campo */
  hint?: React.ReactNode
  /** Mensagem de erro: troca a ajuda e marca o campo como inválido */
  error?: React.ReactNode
  /** Mostra "(opcional)" ao lado do rótulo */
  optional?: boolean
  /** Classe do bloco externo (rótulo + campo + mensagem) */
  wrapperClassName?: string
}

type TextFieldProps = FieldProps & React.ComponentProps<"input">

/*
 * Campo de uma linha. Compatível com react-hook-form: {...register("nome")} e `ref`.
 * <TextField label="Celular com WhatsApp" hint="..." error={errors.tel?.message} inputMode="tel" autoComplete="tel" />
 */
function TextField({
  label,
  hint,
  error,
  optional,
  wrapperClassName,
  id: idProp,
  className,
  type = "text",
  ref,
  ...props
}: TextFieldProps) {
  const autoId = React.useId()
  const id = idProp ?? autoId
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const showError = Boolean(error)
  // Com erro, a mensagem continua ligada junto da ajuda (se houver)
  const describedById = describedBy(showError && errorId, Boolean(hint) && hintId)

  return (
    <div
      data-slot="text-field"
      className={cn("flex flex-col gap-2", wrapperClassName)}
    >
      <FieldLabel htmlFor={id} optional={optional} disabled={props.disabled}>
        {label}
      </FieldLabel>
      <input
        ref={ref}
        id={id}
        type={type}
        data-slot="input"
        aria-invalid={showError || undefined}
        aria-describedby={describedById}
        className={cn(controlClasses, "h-14 py-3.5", className)}
        {...props}
      />
      {hint ? (
        <FieldMessage id={hintId} className={showError ? "sr-only" : undefined}>
          {hint}
        </FieldMessage>
      ) : null}
      {showError ? (
        <FieldMessage id={errorId} tone="error">
          {error}
        </FieldMessage>
      ) : null}
    </div>
  )
}

type TextAreaProps = FieldProps & React.ComponentProps<"textarea">

/* Texto longo (Figma: 120px de altura mínima). Mesma API do TextField. */
function TextArea({
  label,
  hint,
  error,
  optional,
  wrapperClassName,
  id: idProp,
  className,
  rows = 4,
  ref,
  ...props
}: TextAreaProps) {
  const autoId = React.useId()
  const id = idProp ?? autoId
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const showError = Boolean(error)
  const describedById = describedBy(showError && errorId, Boolean(hint) && hintId)

  return (
    <div
      data-slot="text-area"
      className={cn("flex flex-col gap-2", wrapperClassName)}
    >
      <FieldLabel htmlFor={id} optional={optional} disabled={props.disabled}>
        {label}
      </FieldLabel>
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        data-slot="textarea"
        aria-invalid={showError || undefined}
        aria-describedby={describedById}
        className={cn(controlClasses, "min-h-30 resize-y py-3.5", className)}
        {...props}
      />
      {hint ? (
        <FieldMessage id={hintId} className={showError ? "sr-only" : undefined}>
          {hint}
        </FieldMessage>
      ) : null}
      {showError ? (
        <FieldMessage id={errorId} tone="error">
          {error}
        </FieldMessage>
      ) : null}
    </div>
  )
}

function FieldLabel({
  htmlFor,
  optional,
  disabled,
  children,
}: {
  htmlFor: string
  optional?: boolean
  disabled?: boolean
  children: React.ReactNode
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        "text-label-lg",
        disabled ? "text-on-disabled" : "text-on-surface"
      )}
    >
      {children}
      {optional ? (
        <span className="ml-2 text-body-sm font-normal text-on-surface-variant">
          (opcional)
        </span>
      ) : null}
    </label>
  )
}

export { TextField, TextArea, FieldLabel }
export type { TextFieldProps, TextAreaProps }
