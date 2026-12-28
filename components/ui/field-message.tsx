import { cn } from "@/lib/utils"
import { Icon } from "@/components/ui/icon"

/*
 * Texto de ajuda (cinza) ou de erro (vermelho com ícone `alert`, nunca só cor).
 * O `id` precisa ser o mesmo citado em `aria-describedby` do controle.
 */
function FieldMessage({
  id,
  tone = "hint",
  className,
  children,
}: {
  id: string
  tone?: "hint" | "error"
  className?: string
  children: React.ReactNode
}) {
  if (tone === "error") {
    return (
      <p
        id={id}
        role="alert"
        className={cn(
          "flex items-start gap-2 text-body-sm text-error",
          className
        )}
      >
        <Icon name="alert" className="mt-0.5 size-5 shrink-0" />
        <span>{children}</span>
      </p>
    )
  }
  return (
    <p
      id={id}
      className={cn("text-body-sm text-on-surface-variant", className)}
    >
      {children}
    </p>
  )
}

/** Junta os ids de ajuda/erro presentes para `aria-describedby` */
function describedBy(...ids: Array<string | false | null | undefined>) {
  const out = ids.filter(Boolean).join(" ")
  return out || undefined
}

export { FieldMessage, describedBy }
