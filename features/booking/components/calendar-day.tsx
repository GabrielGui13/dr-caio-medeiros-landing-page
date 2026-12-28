import { cn } from "@/lib/utils";
import { parseISODate, formatFullDate } from "@/lib/date";
import type { DayStatus } from "../types";

type CalendarDayProps = {
  /** "2026-10-21" */
  date: string;
  status: DayStatus;
  isToday?: boolean;
  selected?: boolean;
  /** Texto da palavra "hoje" */
  todayLabel: string;
  onSelect?: (date: string) => void;
};

const base =
  "flex h-14 w-full flex-col items-center justify-center rounded border text-label-lg md:h-16";

/*
 * Dia do calendário (Figma "Dia" 17:71). Disponível = botão (aria-pressed); sem horário e passado
 * = texto, fora do Tab, com o motivo para leitor de tela. Hoje: borda verde + "hoje".
 */
export function CalendarDay({ date, status, isToday, selected, todayLabel, onSelect }: CalendarDayProps) {
  const day = parseISODate(date).day;
  const label = formatFullDate(date);

  if (status !== "available") {
    return (
      <div
        className={cn(
          base,
          status === "full" && "border-transparent bg-surface-container-low text-on-surface-variant",
          status === "past" && "border-transparent bg-transparent font-normal text-on-surface-variant",
          isToday && "border-2 border-secondary bg-surface-container-lowest text-secondary",
        )}
      >
        <span aria-hidden className={cn(status === "full" && "line-through")}>
          {day}
        </span>
        <span className="sr-only">
          {label}, {status === "full" ? "sem horário livre" : "data passada"}
        </span>
      </div>
    );
  }

  return (
    <button
      type="button"
      /* Hoje: o nome acessível começa com o texto visível ("18 hoje"), como pede a WCAG 2.5.3 */
      aria-label={isToday ? `${day} ${todayLabel}, ${label}, disponível` : `${label}, disponível`}
      aria-pressed={!!selected}
      aria-current={isToday ? "date" : undefined}
      onClick={() => onSelect?.(date)}
      className={cn(
        base,
        "cursor-pointer border-outline bg-surface-container-lowest text-on-surface transition-colors hover:bg-surface-container-low",
        isToday && !selected && "border-2 border-secondary text-secondary",
        selected && "border-primary bg-primary text-on-primary hover:bg-primary",
      )}
    >
      <span aria-hidden>{day}</span>
      {isToday ? " " : null}
      {isToday ? (
        <span aria-hidden className="text-label-md leading-none">
          {todayLabel}
        </span>
      ) : null}
    </button>
  );
}

/* Célula vazia da grade (dias de fora do mês) */
export function CalendarDayEmpty() {
  return <div aria-hidden className="h-14 md:h-16" />;
}
