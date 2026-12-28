"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { bookingContent as c } from "@/content/booking";
import { addMonths, formatFullDate } from "@/lib/date";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { useAvailability } from "../hooks/useAvailability";
import { useBooking } from "../hooks/useBooking";
import { useBookingStep } from "../hooks/useBookingStep";
import { bookingPrice } from "../pricing";
import type { BookingType, Period } from "../types";
import { BookingFrame, StepActions, StepProgress } from "./booking-frame";
import { BookingCalendar } from "./booking-calendar";
import { TimeSlotGroup } from "./time-slot";

const periods: Period[] = ["dawn", "morning", "afternoon", "night"];

/** "2027-01-12" → "Madrugada de segunda para terça" */
function dawnTitle(date: string) {
  const weekday = (offset: number) =>
    new Intl.DateTimeFormat("pt-BR", { weekday: "long", timeZone: "UTC" })
      .format(new Date(Date.parse(`${date}T12:00:00Z`) + offset * 86_400_000))
      .replace("-feira", "");
  return c.schedule.dawnOf(weekday(-1), weekday(0));
}

const bar = "rounded bg-surface-container-high motion-safe:animate-pulse";

/* Etapa 2: dia e horário */
export function ScheduleStep() {
  const { state, setMonth, setDate, setTime } = useBooking();
  const { ready, canContinue, goNext, goBack, titleRef } = useBookingStep(2);

  const av = useAvailability({
    month: ready ? (state.month ?? "current") : null,
    date: ready ? state.date : null,
    type: state.type,
  });

  const slotsHeading = React.useRef<HTMLHeadingElement>(null);
  const firstFree = React.useRef<HTMLInputElement>(null);
  // Dia escolhido agora (clique) e ainda sem foco no primeiro horário livre
  const pendingFocus = React.useRef<string | null>(null);
  const [announcement, setAnnouncement] = React.useState("");

  const onSelectDay = (date: string) => {
    setDate(date);
    pendingFocus.current = date;
    setAnnouncement(c.schedule.announce(formatFullDate(date)));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // O título "Horários para…" já existe; rola até ele agora
    requestAnimationFrame(() =>
      slotsHeading.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }),
    );
  };

  // Quando os horários do dia clicado chegam, o foco vai para o primeiro horário livre
  React.useEffect(() => {
    if (av.slots && pendingFocus.current === state.date) {
      pendingFocus.current = null;
      firstFree.current?.focus({ preventScroll: true });
    }
  }, [av.slots, state.date]);

  // Horário escolhido antes e que deixou de estar livre (alguém marcou): desmarca para não seguir com ele
  React.useEffect(() => {
    if (av.slots && state.time && !av.slots.some((s) => s.time === state.time && s.available)) setTime("");
  }, [av.slots, state.time, setTime]);

  const month = av.month;
  const slots = av.slots ?? [];
  const hasFree = slots.some((s) => s.available);

  return (
    <BookingFrame step={2}>
      <StepProgress step={2} label={c.progress.schedule.desktop} />
      <h1
        ref={titleRef}
        tabIndex={-1}
        className="text-headline-lg-mobile text-primary outline-none md:text-headline-lg"
      >
        {c.schedule.title}
      </h1>

      {av.monthError ? (
        <div role="alert" className="flex flex-col items-start gap-4 rounded bg-surface-container-low p-6">
          <p className="flex items-start gap-3 text-label-lg text-error">
            <Icon name="alert" className="mt-0.5 shrink-0" />
            {c.schedule.loadError}
          </p>
          <Button type="button" variant="secondary" onClick={av.retryMonth}>
            {c.schedule.retry}
          </Button>
        </div>
      ) : month && ready ? (
        <BookingCalendar
          month={month.month}
          today={month.today}
          days={month.days}
          selected={state.date}
          onSelect={onSelectDay}
          onPrevious={() => setMonth(addMonths(month.month, -1))}
          onNext={() => setMonth(addMonths(month.month, 1))}
          hasPrevious={month.hasPrevious}
          hasNext={month.hasNext}
          labels={{
            previous: c.schedule.previous,
            next: c.schedule.next,
            today: c.schedule.today,
            navLabel: c.schedule.monthNavLabel,
          }}
        />
      ) : (
        <div role="status" aria-busy className="flex flex-col gap-4">
          <span className="sr-only">{c.loading}</span>
          <div aria-hidden className={cn(bar, "h-14")} />
          <div aria-hidden className={cn(bar, "h-72")} />
        </div>
      )}

      <p className="flex items-start gap-3 text-body-md text-on-surface">
        <Icon name="info" className="mt-0.5 shrink-0" />
        {c.schedule.legend}
      </p>

      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>

      <hr className="border-border" />

      <section aria-labelledby="slots-title" className="flex flex-col gap-6">
        <h2
          id="slots-title"
          ref={slotsHeading}
          tabIndex={-1}
          className="scroll-mt-28 text-headline-md-mobile text-primary outline-none md:text-headline-md"
        >
          {state.date ? c.schedule.slotsTitle(formatFullDate(state.date)) : c.schedule.pickDay}
        </h2>

        {state.date && av.slotsError ? (
          <div role="alert" className="flex flex-col items-start gap-4">
            <p className="flex items-start gap-3 text-label-lg text-error">
              <Icon name="alert" className="mt-0.5 shrink-0" />
              {c.schedule.loadError}
            </p>
            <Button type="button" variant="secondary" onClick={av.retrySlots}>
              {c.schedule.retry}
            </Button>
          </div>
        ) : state.date && av.slotsLoading ? (
          <div role="status" aria-busy className="flex flex-col gap-3">
            <span className="sr-only">{c.loading}</span>
            <div aria-hidden className={cn(bar, "h-6 w-24")} />
            <div aria-hidden className={cn(bar, "h-14")} />
            <div aria-hidden className={cn(bar, "h-14")} />
          </div>
        ) : state.date && (!hasFree || slots.length === 0) ? (
          <p className="text-body-md text-on-surface-variant">{c.schedule.noSlots}</p>
        ) : state.date ? (
          <div className="flex flex-col gap-6">
            {/* Um grupo por período que tem horário no dia (madrugada, manhã, tarde, noite), em ordem */}
            {periods.map((period) => {
              const group = slots.filter((s) => s.period === period);
              if (group.length === 0) return null;
              const title = period === "dawn" && state.date ? dawnTitle(state.date) : c.schedule[period];
              const firstWithFree = periods.find((p) => slots.some((s) => s.period === p && s.available));
              return (
                <TimeSlotGroup
                  key={period}
                  period={period}
                  title={
                    state.type === "home" && state.date
                      ? c.schedule.periodPrice(title, bookingPrice("home", state.date, group[0].time).text)
                      : title
                  }
                  name={`time-${period}`}
                  value={state.time}
                  onValueChange={setTime}
                  slots={group}
                  busyLabel={c.schedule.busy}
                  firstFreeRef={period === firstWithFree ? firstFree : undefined}
                />
              );
            })}
          </div>
        ) : null}
      </section>

      {state.type === "home" ? <PriceMeter type={state.type} date={state.date} time={state.time} /> : null}

      <StepActions>
        <Button type="button" variant="secondary" icon={<Icon name="arrow-left" />} onClick={goBack}>
          {c.actions.back}
        </Button>
        <Button
          type="button"
          icon={<Icon name="arrow-right" />}
          disabled={!ready || !canContinue}
          onClick={goNext}
        >
          {c.actions.next}
        </Button>
      </StepActions>
    </BookingFrame>
  );
}

/*
 * Valor da visita em casa, atualizado a cada escolha de dia e horário (dia útil, fim de semana,
 * feriado, noite). O leitor de tela ouve o novo valor quando ele muda.
 */
function PriceMeter({ type, date, time }: { type: BookingType; date?: string | null; time?: string | null }) {
  const p = c.schedule.price;
  const price = date ? bookingPrice(type, date, time ?? undefined) : null;
  const detail = !price
    ? p.start(site.services.home.from)
    : time
      ? p.slot(price.reason)
      : p.day(price.text, price.reason);
  return (
    <section
      aria-labelledby="price-meter"
      className="flex flex-col gap-2 rounded bg-surface-container-low p-4 md:flex-row md:items-center md:justify-between md:gap-6 md:p-6"
    >
      <div className="flex flex-col gap-1">
        <h2 id="price-meter" className="text-label-lg text-on-surface">
          {p.label}
        </h2>
        <p aria-live="polite" className="text-body-md text-on-surface">
          {price && time ? <strong className="mr-2 text-headline-md-mobile text-primary md:text-headline-md">{price.text}</strong> : null}
          {detail}
        </p>
      </div>
      <a
        href={site.services.home.href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-14 items-center self-start text-body-md text-primary underline underline-offset-4 md:self-center"
      >
        {p.table}
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    </section>
  );
}
