import * as React from "react";

import { cn } from "@/lib/utils";

type ChoiceOptionProps = Omit<React.ComponentProps<"input">, "type" | "children"> & {
  label: React.ReactNode;
};

/*
 * Opção em caixa (Figma "Quem vai ser atendido?"): rádio nativo dentro de um <label> de 56px.
 * Selecionada = borda 2px + fundo claro + rádio preenchido (não depende só da cor).
 */
export function ChoiceOption({ label, className, ref, ...props }: ChoiceOptionProps) {
  return (
    <label
      className={cn(
        "group flex min-h-14 w-full cursor-pointer items-center gap-4 rounded border border-outline bg-surface-container-lowest px-4 py-3 text-body-md text-on-surface transition-colors",
        "hover:bg-surface-container-low",
        "has-checked:border-2 has-checked:border-primary has-checked:bg-surface-container-low has-checked:px-[15px] has-checked:py-[11px]",
        "has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus-ring",
        className,
      )}
    >
      <input ref={ref} type="radio" className="peer sr-only" {...props} />
      <span
        aria-hidden
        className="flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-outline bg-surface-container-lowest group-has-checked:border-primary"
      >
        <span className="hidden size-3.5 rounded-full bg-primary group-has-checked:block" />
      </span>
      <span className="min-w-0">{label}</span>
    </label>
  );
}
