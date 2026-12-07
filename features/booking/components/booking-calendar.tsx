import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { WEEKDAY_SHORT, formatMonthTitle, weekdayOf } from "@/lib/date";
import { cn } from "@/lib/utils";
import type { DayAvailability } from "../types";
import { CalendarDay, CalendarDayEmpty } from "./calendar-day";

type BookingCalendarProps = {
  /** "2026-10" */
  month: string;
  today: string;
  days: DayAvailability[];
  selected?: string;
  onSelect: (date: string) => void;
  onPrevious: () => void;
  onNext: () => void;
  hasPrevious: boolean;
  hasNext: boolean;
  loading?: boolean;
  labels: { previous: string; next: string; today: string; navLabel: string };
  className?: string;
};

/*
 * Calendário do mês: cabeçalho com "Anterior" / "Próximo", dias da semana e grade de dias.
 * "Anterior" desativado no mês atual. O mês é anunciado a cada troca (aria-live).
 */
export function BookingCalendar({
  month,
  today,
  days,
  selected,
  onSelect,
  onPrevious,
  onNext,
  hasPrevious,
  hasNext,
  loading,
  labels,
  className,
}: BookingCalendarProps) {
  const offset = days.length ? weekdayOf(days[0].date) : 0;
  const title = formatMonthTitle(month);

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div role="group" aria-label={labels.navLabel} className="flex flex-wrap items-center justify-between gap-3 md:flex-nowrap">
        <h3
          aria-live="polite"
          className="order-first w-full text-label-lg text-on-surface md:order-none md:w-auto md:flex-1 md:text-center md:text-headline-md md:font-medium md:order-2"
        >
          {title}
        </h3>
        <Button
          type="button"
          variant="secondary"
          className="order-2 flex-1 md:order-1 md:flex-none"
          icon={<Icon name="chevron-left" />}
          disabled={!hasPrevious || loading}
          onClick={onPrevious}
        >
          {labels.previous}
        </Button>
        <Button
          type="button"
          variant="secondary"
          className="order-3 flex-1 md:flex-none"
          icon={<Icon name="chevron-right" />}
          disabled={!hasNext || loading}
          onClick={onNext}
        >
          {labels.next}
        </Button>
      </div>

      <div aria-hidden className="grid grid-cols-7 gap-1 md:gap-2">
        {WEEKDAY_SHORT.map((w) => (
          <span key={w} className="text-center text-label-md text-on-surface-variant md:text-label-lg md:font-medium">
            {w}
          </span>
        ))}
      </div>

      <ul
        aria-label={title}
        aria-busy={loading || undefined}
        className={cn("grid list-none grid-cols-7 gap-1 p-0 md:gap-2", loading && "opacity-60")}
      >
        {Array.from({ length: offset }, (_, i) => (
          <li key={`empty-${i}`} aria-hidden>
            <CalendarDayEmpty />
          </li>
        ))}
        {days.map((d) => (
          <li key={d.date}>
            <CalendarDay
              date={d.date}
              status={d.status}
              isToday={d.date === today}
              selected={d.date === selected}
              todayLabel={labels.today}
              onSelect={onSelect}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
