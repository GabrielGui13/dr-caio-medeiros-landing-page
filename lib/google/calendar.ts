import "server-only";

import { getAccessToken, getCalendarSettings } from "./auth";

/*
 * Google Calendar API v3 por REST (fetch), sem o SDK googleapis.
 * Referência: https://developers.google.com/calendar/api/v3/reference
 */

const API = "https://www.googleapis.com/calendar/v3";

export class GoogleApiError extends Error {
  constructor(
    readonly status: number,
    readonly body: string,
    readonly operation: string,
  ) {
    super(`Google Calendar (${operation}) respondeu ${status}: ${body.slice(0, 500)}`);
    this.name = "GoogleApiError";
  }
}

async function request<T>(operation: string, path: string, init: RequestInit = {}): Promise<T> {
  const token = await getAccessToken();
  const response = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
    // Agenda muda a todo momento: nunca usar cache do Next
    cache: "no-store",
    signal: init.signal ?? AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new GoogleApiError(response.status, await response.text(), operation);
  return (await response.json()) as T;
}

export type BusyInterval = { start: Date; end: Date };

type FreeBusyResponse = {
  calendars: Record<string, { busy?: { start: string; end: string }[]; errors?: { reason: string }[] }>;
};

/** Períodos ocupados da agenda entre `start` e `end` (qualquer evento que não esteja como "Disponível") */
export async function queryFreeBusy(start: Date, end: Date): Promise<BusyInterval[]> {
  const { calendarId } = getCalendarSettings();
  const data = await request<FreeBusyResponse>("freeBusy", "/freeBusy", {
    method: "POST",
    body: JSON.stringify({
      timeMin: start.toISOString(),
      timeMax: end.toISOString(),
      items: [{ id: calendarId }],
    }),
  });
  const calendar = data.calendars[calendarId];
  if (!calendar || calendar.errors?.length) {
    // "notFound": a agenda não existe ou não foi compartilhada com a conta usada
    throw new GoogleApiError(404, JSON.stringify(calendar?.errors ?? "agenda ausente"), "freeBusy");
  }
  return (calendar.busy ?? []).map((b) => ({ start: new Date(b.start), end: new Date(b.end) }));
}

/** Formato de data/hora local que a API aceita junto de `timeZone` */
export type EventDateTime = { dateTime: string; timeZone: string };

export type CalendarEventInput = {
  summary: string;
  description: string;
  location?: string;
  start: EventDateTime;
  end: EventDateTime;
  /** "tentative" para pedidos que o médico ainda confirma */
  status?: "confirmed" | "tentative";
  /** Cor do evento no Google Agenda ("5" = amarelo, para pedidos a confirmar) */
  colorId?: string;
  attendees?: { email: string; displayName?: string }[];
  conferenceData?: unknown;
  extendedProperties?: { private: Record<string, string> };
  reminders?: { useDefault: boolean };
};

export type CalendarEvent = {
  id: string;
  htmlLink?: string;
  hangoutLink?: string;
  conferenceData?: {
    createRequest?: { status?: { statusCode?: "pending" | "success" | "failure" } };
    entryPoints?: { entryPointType: string; uri: string }[];
  };
};

/** Cria o evento na agenda. `withConference` = pedir sala do Meet junto */
export async function insertEvent(event: CalendarEventInput, withConference: boolean): Promise<CalendarEvent> {
  const { calendarId, sendInvites } = getCalendarSettings();
  const params = new URLSearchParams({
    conferenceDataVersion: withConference ? "1" : "0",
    sendUpdates: sendInvites && event.attendees?.length ? "all" : "none",
  });
  const body = sendInvites ? event : { ...event, attendees: undefined };
  return request<CalendarEvent>("events.insert", `/calendars/${encodeURIComponent(calendarId)}/events?${params}`, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function getEvent(eventId: string): Promise<CalendarEvent> {
  const { calendarId } = getCalendarSettings();
  return request<CalendarEvent>(
    "events.get",
    `/calendars/${encodeURIComponent(calendarId)}/events/${encodeURIComponent(eventId)}`,
  );
}
