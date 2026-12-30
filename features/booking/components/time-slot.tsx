import * as React from "react";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import type { Period } from "../types";

type TimeSlotProps = Omit<React.ComponentProps<"input">, "type" | "value" | "children"> & {
  /** Ex.: "09:00" */
  value: string;
  /** Texto do estado ocupado ("ocupado") */
  busyLabel: string;
  /** Ocupado: sem fundo, com o texto "ocupado", desativado */
  busy?: boolean;
};

/* Horário (Figma "Horário" 17:92): rádio nativo de 56px; Livre / Ocupado / Selecionado */
export function TimeSlot({ value, busy, busyLabel, className, ...props }: TimeSlotProps) {
  return (
    <label
      className={cn(
        "group flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded border border-outline bg-surface-container-lowest text-label-lg text-on-surface transition-colors",
        "hover:bg-surface-container-low",
        "has-checked:border-primary has-checked:bg-primary has-checked:text-on-primary",
        "has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus-ring",
        busy && "cursor-not-allowed border-transparent bg-surface-container-low text-on-surface-variant hover:bg-surface-container-low",
        className,
      )}
    >
      <input type="radio" value={value} disabled={busy} className="peer sr-only" {...props} />
      <Icon name="check" className="hidden size-5 group-has-checked:block" />
      <span className={cn(busy && "text-body-md font-normal")}>{value}</span>
      {busy ? <span className="text-body-sm font-normal">{busyLabel}</span> : null}
    </label>
  );
}

const periodIcon = { dawn: "moon", morning: "sun", afternoon: "sunset", night: "moon" } as const;

type TimeSlotGroupProps = {
  /** Período (define o ícone): madrugada, manhã, tarde ou noite */
  period: Period;
  title: string;
  name: string;
  value?: string;
  onValueChange?: (value: string) => void;
  slots: { time: string; available: boolean }[];
  busyLabel: string;
  className?: string;
  /** Ref do primeiro horário livre (foco ao escolher o dia) */
  firstFreeRef?: React.Ref<HTMLInputElement>;
};

/* Horários de um período num fieldset: 4 colunas no desktop e 2 no celular */
export function TimeSlotGroup({
  period,
  title,
  name,
  value,
  onValueChange,
  slots,
  busyLabel,
  className,
  firstFreeRef,
}: TimeSlotGroupProps) {
  const firstFree = slots.findIndex((s) => s.available);
  return (
    <fieldset className={cn("m-0 flex min-w-0 flex-col gap-3 border-0 p-0", className)}>
      <legend className="mb-3 flex items-center gap-2 p-0 text-label-lg text-primary">
        <Icon name={periodIcon[period]} className="size-6 text-secondary" />
        {title}
      </legend>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {slots.map((s, i) => (
          <TimeSlot
            key={s.time}
            name={name}
            value={s.time}
            busy={!s.available}
            busyLabel={busyLabel}
            checked={value === s.time}
            onChange={() => onValueChange?.(s.time)}
            ref={i === firstFree ? firstFreeRef : undefined}
          />
        ))}
      </div>
    </fieldset>
  );
}
