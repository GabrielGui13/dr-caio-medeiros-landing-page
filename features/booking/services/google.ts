import "server-only";

import { schedule } from "@/config/schedule";
import { serviceAreas } from "@/config/service-area";
import { site } from "@/config/site";
import { queryFreeBusy, insertEvent, type CalendarEventInput } from "@/lib/google/calendar";
import { meetConferenceRequest, resolveMeetLink } from "@/lib/google/meet";
import type { AvailabilityProvider } from "./availability";
import type { BookingProvider, CoverageProvider } from "./booking";
import { checkCoverage } from "./coverage";
import {
  addDays,
  addMonths,
  buildMonthDays,
  buildSlots,
  dayRange,
  monthRange,
  pickNextSlots,
  todayIn,
  zonedTime,
} from "./slots";
import { bookingPrice } from "../pricing";
import type { BookingInput, BookingType, DetailsInput } from "../types";

/*
 * Agenda real: horários = grade de config/schedule.ts menos o que está ocupado no Google Agenda
 * do médico. Ao confirmar, a consulta vira um evento na agenda (vídeo com sala do Meet).
 */

const { timeZone, minNoticeHours, monthsAhead } = schedule;

/** Folga para consultar a agenda além das bordas do período (cobre o deslocamento) */
const EDGE_MS = 2 * 3_600_000;

const today = () => todayIn(timeZone);

/** "Próximos horários livres" olha até 14 dias à frente */
const NEXT_SLOTS_DAYS = 14;
const currentMonth = () => today().slice(0, 7);

async function busyBetween(range: { start: Date; end: Date }) {
  return queryFreeBusy(new Date(range.start.getTime() - EDGE_MS), new Date(range.end.getTime() + EDGE_MS));
}

const context = (type: BookingType, busy: Awaited<ReturnType<typeof busyBetween>>) => ({
  rule: schedule.rules[type],
  busy,
  now: new Date(),
  timeZone,
  minNoticeHours,
});

export const googleAvailability: AvailabilityProvider = {
  async getToday() {
    return today();
  },

  async getAvailableDays(month, type = "home") {
    const first = currentMonth();
    const last = addMonths(first, monthsAhead - 1);
    const base = { month, today: today(), hasPrevious: month > first, hasNext: month < last };
    // Fora da janela: nada a consultar
    if (month < first || month > last) {
      return { ...base, days: buildMonthDays(month, { ...context(type, []), rule: { ...schedule.rules[type], blocks: [] } }) };
    }
    const busy = await busyBetween(monthRange(month, timeZone));
    return { ...base, days: buildMonthDays(month, context(type, busy)) };
  },

  async getSlots(date, type) {
    if (date < today() || date.slice(0, 7) > addMonths(currentMonth(), monthsAhead - 1)) return { date, slots: [] };
    const busy = await busyBetween(dayRange(date, timeZone));
    return { date, slots: buildSlots(date, context(type, busy)) };
  },

  async getNextSlots(types, limit) {
    // Uma consulta só à agenda para as próximas duas semanas (dentro da janela de meses)
    const from = today();
    const lastDay = addDays(`${addMonths(currentMonth(), monthsAhead)}-01`, -1);
    const days = Math.max(0, Math.min(NEXT_SLOTS_DAYS, (Date.parse(lastDay) - Date.parse(from)) / 86_400_000 + 1));
    if (days === 0) return [];
    const range = { start: dayRange(from, timeZone).start, end: dayRange(addDays(from, days - 1), timeZone).end };
    const busy = await busyBetween(range);
    return pickNextSlots(from, days, types, (date, type) => buildSlots(date, context(type, busy)), limit);
  },
};

const typeLabel: Record<BookingType, string> = {
  home: "Visita em casa",
  video: "Consulta por vídeo",
  clinic: "Consulta presencial",
};

/** Texto do evento: tudo o que o médico precisa para atender e confirmar */
function describe(input: BookingInput) {
  const d: DetailsInput = input.details;
  const other = d.who === "other";
  const home = input.type === "home";
  const notify = { requester: "quem agendou", patient: "o paciente", both: "os dois" }[d.notifyTo];
  const price = bookingPrice(input.type, input.date, input.time);
  const blocks = [
    [`${typeLabel[input.type]} agendada pelo site.`, home ? "PEDIDO A CONFIRMAR: responda ao paciente pelo WhatsApp." : ""],
    [`Valor: ${price.text} (${price.reason.toLowerCase()})`],
    [
      `Paciente: ${d.patientName}`,
      `Nascimento: ${d.birthDate}`,
      d.patientPhone ? `Celular do paciente: ${d.patientPhone}` : "",
      !other && d.email ? `E-mail: ${d.email}` : "",
      other ? `Agendado por: ${d.requesterName} (${d.relationship}), celular ${d.requesterPhone}` : "",
      other && d.email ? `E-mail de quem agendou: ${d.email}` : "",
      other ? `Mensagens para: ${notify}` : "",
    ],
    home ? [`Endereço: ${d.address}`, `CEP/bairro verificado: ${input.cep || input.neighborhood}`] : [],
    // Dado de saúde só vai para a agenda com a autorização específica
    [d.reason && d.consentHealth ? `Motivo: ${d.reason}` : ""],
    [`Lembretes autorizados: ${d.consentReminder ? "sim" : "não"}`],
  ];
  return blocks
    .map((lines) => lines.filter(Boolean).join("\n"))
    .filter(Boolean)
    .join("\n\n");
}

function toEvent(input: BookingInput): CalendarEventInput {
  const rule = schedule.rules[input.type];
  const start = zonedTime(input.date, input.time, timeZone);
  const end = new Date(start.getTime() + rule.durationMinutes * 60_000);
  // Data/hora local + timeZone: o Google mostra certo mesmo se o fuso mudar
  const local = (instant: Date) => ({
    dateTime: new Intl.DateTimeFormat("sv-SE", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
      .format(instant)
      .replace(" ", "T"),
    timeZone,
  });
  const pending = input.type === "home";
  // Quem marcou (o paciente ou o familiar) entra como convidado: recebe o convite com o link do Meet
  const email = input.details.email.trim();
  const guestName = input.details.who === "other" ? input.details.requesterName : input.details.patientName;
  return {
    summary: `${pending ? "[A confirmar] " : ""}${typeLabel[input.type]}: ${input.details.patientName}`,
    description: describe(input),
    location: input.type === "home" ? input.details.address : input.type === "clinic" ? site.address.street : undefined,
    start: local(start),
    end: local(end),
    status: pending ? "tentative" : "confirmed",
    colorId: pending ? "5" : undefined,
    attendees: email ? [{ email, displayName: guestName }] : undefined,
    extendedProperties: { private: { origem: "site", tipo: input.type } },
  };
}

export const googleBooking: BookingProvider = {
  async createBooking(input) {
    const withMeet = input.type === "video";
    const event = await insertEvent(
      { ...toEvent(input), conferenceData: withMeet ? meetConferenceRequest() : undefined },
      withMeet,
    );

    let meetLink: string | undefined;
    if (withMeet) {
      try {
        meetLink = await resolveMeetLink(event);
      } catch (error) {
        // A consulta já está na agenda: o médico envia o link manualmente
        console.error("Google Meet", error);
      }
    }

    return {
      id: event.id,
      status: input.type === "home" ? "pending_confirmation" : "confirmed",
      meetLink,
      createdAt: new Date().toISOString(),
      summary: {
        type: input.type,
        date: input.date,
        time: input.time,
        address: input.details.address,
        neighborhood: input.neighborhood,
        patientName: input.details.patientName,
        requesterName: input.details.who === "other" ? input.details.requesterName : undefined,
        relationship: input.details.who === "other" ? input.details.relationship : undefined,
      },
    };
  },
};

/** Área atendida em casa, a partir de config/service-area.ts */
export const googleCoverage: CoverageProvider = {
  async checkCoverage(query) {
    return checkCoverage(query, serviceAreas);
  },
};
