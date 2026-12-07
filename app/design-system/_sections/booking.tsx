"use client";

import * as React from "react";

import { BookingCalendar } from "@/features/booking/components/booking-calendar";
import { CalendarDay, CalendarDayEmpty } from "@/features/booking/components/calendar-day";
import { Step, Stepper } from "@/features/booking/components/step";
import { TimeSlot, TimeSlotGroup } from "@/features/booking/components/time-slot";
import { Icon } from "@/components/ui/icon";
import { bookingContent as c } from "@/content/booking";
import type { DayAvailability } from "@/features/booking/types";

const TODAY = "2026-10-18";
const MONTH = "2026-10";
// Dias do mês como no mock: 1 a 17 passados; 22, 25 e 29 sem horário
const DAYS: DayAvailability[] = Array.from({ length: 31 }, (_, i) => {
  const day = i + 1;
  const date = `${MONTH}-${String(day).padStart(2, "0")}`;
  if (date < TODAY) return { date, status: "past" };
  return { date, status: [22, 25, 29].includes(day) ? "full" : "available" };
});

const Caption = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-2 text-body-sm text-on-surface-variant">{children}</p>
);

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="flex flex-col gap-4">
    <h3 className="text-headline-md text-primary">{title}</h3>
    {children}
  </div>
);

const labels = {
  previous: c.schedule.previous,
  next: c.schedule.next,
  today: c.schedule.today,
  navLabel: c.schedule.monthNavLabel,
};

export function BookingSection() {
  const [date, setDate] = React.useState<string | undefined>("2026-10-21");
  const [time, setTime] = React.useState<string | undefined>("09:00");

  return (
    <section aria-labelledby="ds-booking" className="flex flex-col gap-12">
      <h2 id="ds-booking" className="text-headline-lg text-primary">
        Agendamento
      </h2>

      <Block title="Dia do calendário">
        <div className="grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
          <div>
            <Caption>Disponível</Caption>
            <CalendarDay date="2026-10-20" status="available" todayLabel={c.schedule.today} />
          </div>
          <div>
            <Caption>Sem horário</Caption>
            <CalendarDay date="2026-10-22" status="full" todayLabel={c.schedule.today} />
          </div>
          <div>
            <Caption>Passado</Caption>
            <CalendarDay date="2026-10-12" status="past" todayLabel={c.schedule.today} />
          </div>
          <div>
            <Caption>Hoje</Caption>
            <CalendarDay date={TODAY} status="available" isToday todayLabel={c.schedule.today} />
          </div>
          <div>
            <Caption>Selecionado</Caption>
            <CalendarDay date="2026-10-23" status="available" selected todayLabel={c.schedule.today} />
          </div>
          <div>
            <Caption>Foco (Tab)</Caption>
            <CalendarDay date="2026-10-26" status="available" todayLabel={c.schedule.today} />
          </div>
          <div>
            <Caption>Vazio</Caption>
            <CalendarDayEmpty />
          </div>
        </div>
        <Caption>Calendário interativo: outubro de 2026 (hoje é 18). Os dias disponíveis entram na ordem do Tab.</Caption>
        <BookingCalendar
          className="max-w-3xl"
          month={MONTH}
          today={TODAY}
          days={DAYS}
          selected={date}
          onSelect={setDate}
          onPrevious={() => {}}
          onNext={() => {}}
          hasPrevious={false}
          hasNext
          labels={labels}
        />
      </Block>

      <Block title="Horário">
        <div className="grid max-w-3xl grid-cols-2 gap-3 md:grid-cols-4">
          <div>
            <Caption>Livre</Caption>
            <TimeSlot name="ds-estados" value="09:00" busyLabel={c.schedule.busy} defaultChecked={false} />
          </div>
          <div>
            <Caption>Ocupado</Caption>
            <TimeSlot name="ds-estados" value="10:00" busy busyLabel={c.schedule.busy} />
          </div>
          <div>
            <Caption>Selecionado</Caption>
            <TimeSlot name="ds-estados" value="11:00" busyLabel={c.schedule.busy} defaultChecked />
          </div>
          <div>
            <Caption>Foco (Tab)</Caption>
            <TimeSlot name="ds-estados" value="11:30" busyLabel={c.schedule.busy} />
          </div>
        </div>
        <div className="flex max-w-3xl flex-col gap-6">
          <TimeSlotGroup
            period="morning"
            title={c.schedule.morning}
            name="ds-manha"
            value={time}
            onValueChange={setTime}
            busyLabel={c.schedule.busy}
            slots={[
              { time: "08:00", available: true },
              { time: "09:00", available: true },
              { time: "10:00", available: false },
              { time: "11:00", available: true },
            ]}
          />
          <TimeSlotGroup
            period="afternoon"
            title={c.schedule.afternoon}
            name="ds-tarde"
            value={time}
            onValueChange={setTime}
            busyLabel={c.schedule.busy}
            slots={[
              { time: "14:00", available: true },
              { time: "15:00", available: true },
              { time: "16:00", available: false },
              { time: "17:00", available: true },
            ]}
          />
        </div>
      </Block>

      <Block title="Etapa">
        <Stepper aria-label={c.steps.label} className="max-w-sm">
          <Step status="done" title={c.steps.type.title} icon={<Icon name="stethoscope" />} statusLabel={c.steps.status.done} />
          <Step status="current" title={c.steps.schedule.title} icon={<Icon name="calendar" />} statusLabel={c.steps.status.current} />
          <Step status="upcoming" title={c.steps.details.title} icon={<Icon name="user" />} statusLabel={c.steps.status.upcoming} />
        </Stepper>
        <Caption>Concluída, Atual e Futura.</Caption>
      </Block>
    </section>
  );
}
