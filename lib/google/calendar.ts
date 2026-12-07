import "server-only";

import type { BookingType, MonthAvailability, SlotsResult } from "@/features/booking/types";

/*
 * Google Calendar (agenda do médico). NÃO implementado: só o contrato.
 *
 * TODO (ao trocar BOOKING_PROVIDER=google):
 *  1. Autenticar com a conta de serviço (GOOGLE_CLIENT_EMAIL + GOOGLE_PRIVATE_KEY) e compartilhar a
 *     agenda (GOOGLE_CALENDAR_ID) com ela. Sem instalar SDK pesado: um JWT assinado + fetch bastam.
 *  2. getAvailableDays: chamar freebusy.query para o mês, descontar os horários ocupados da grade
 *     de atendimento e devolver o estado de cada dia (past / full / available) e o `today` do servidor.
 *  3. getSlots: o mesmo freebusy para o dia, marcando `available` em cada horário da grade.
 *  4. createEvent: events.insert na agenda (ver lib/google/meet.ts para o vídeo).
 */
const notReady = (fn: string): never => {
  throw new Error(
    `lib/google/calendar.ts: ${fn} ainda não foi implementado. Use BOOKING_PROVIDER=mock ou implemente a integração (veja o TODO).`,
  );
};

export async function getFreeBusyDays(month: string): Promise<MonthAvailability> {
  return notReady(`getFreeBusyDays(${month})`);
}

export async function getFreeBusySlots(date: string, type: BookingType): Promise<SlotsResult> {
  return notReady(`getFreeBusySlots(${date}, ${type})`);
}

export type CalendarEventInput = {
  summary: string;
  description: string;
  /** "2026-10-21" + "09:00", horário de Brasília */
  date: string;
  time: string;
  durationMinutes: number;
  /** Pede ao Google que crie a sala do Meet junto do evento */
  withMeet: boolean;
};

export type CalendarEvent = { id: string; meetLink?: string };

export async function createCalendarEvent(input: CalendarEventInput): Promise<CalendarEvent> {
  return notReady(`createCalendarEvent(${input.date} ${input.time})`);
}
