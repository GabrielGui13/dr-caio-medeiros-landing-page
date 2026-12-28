import Link from "next/link";
import * as React from "react";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export type StepStatus = "done" | "current" | "upcoming";

type StepProps = {
  status: StepStatus;
  /** O título já inclui o número ("1. Tipo de atendimento") */
  title: string;
  /** Ícone da etapa (etapas atual e futura; a concluída mostra o check) */
  icon: React.ReactNode;
  /** Texto abaixo do título; padrão por estado ("Concluído", "Você está aqui", "A seguir") */
  statusLabel: string;
  /** Etapa concluída pode ser um link para voltar */
  href?: string;
  className?: string;
};

/* Etapa do agendamento (Figma "Etapa" 17:118): Concluída / Atual / Futura, nunca só pela cor */
export function Step({ status, title, icon, statusLabel, href, className }: StepProps) {
  const text = (
    <span className="flex min-w-0 flex-col">
      <span
        className={cn(
          "text-body-md",
          status === "current" && "text-label-lg text-primary",
          status !== "current" && "text-on-surface-variant",
        )}
      >
        {title}
      </span>
      <span
        className={cn(
          "text-body-sm",
          status === "upcoming" ? "text-on-surface-variant" : "text-secondary",
        )}
      >
        {statusLabel}
      </span>
    </span>
  );

  return (
    <li
      aria-current={status === "current" ? "step" : undefined}
      className={cn("flex items-center gap-4", className)}
    >
      <span
        aria-hidden
        className={cn(
          "flex size-12 shrink-0 items-center justify-center rounded [&_svg]:size-6",
          status === "done" && "bg-secondary text-on-secondary",
          status === "current" && "bg-primary text-on-primary",
          status === "upcoming" && "bg-surface-container-high text-on-surface-variant",
        )}
      >
        {status === "done" ? <Icon name="check" /> : icon}
      </span>
      {href && status === "done" ? (
        <Link href={href} className="min-w-0 rounded underline-offset-4 hover:underline">
          {text}
        </Link>
      ) : (
        text
      )}
    </li>
  );
}

/* Lista ordenada de etapas */
export function Stepper({ className, ...props }: React.ComponentProps<"ol">) {
  return <ol className={cn("flex flex-col gap-4", className)} {...props} />;
}
