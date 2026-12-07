import "server-only";

import { createCalendarEvent, getFreeBusyDays, getFreeBusySlots } from "@/lib/google/calendar";
import { createMeetLink } from "@/lib/google/meet";
import type { AvailabilityProvider } from "./availability";
import type { BookingProvider, CoverageProvider } from "./booking";
import { mockCoverage } from "./mock/coverage";

/*
 * Implementação Google: agenda e Meet pelas stubs de lib/google (ainda lançam erro claro).
 * A cobertura de endereço continua simulada até existir uma fonte real (CEP/bairros do médico).
 */
/* Hoje em Brasília, calculado no servidor */
const todayInBrazil = () =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Sao_Paulo" }).format(new Date());

export const googleAvailability: AvailabilityProvider = {
  getToday: async () => todayInBrazil(),
  getAvailableDays: getFreeBusyDays,
  getSlots: getFreeBusySlots,
};

export const googleBooking: BookingProvider = {
  async createBooking(input) {
    const withMeet = input.type === "video";
    const event = await createCalendarEvent({
      summary: `Consulta: ${input.details.patientName}`,
      description: input.details.reason,
      date: input.date,
      time: input.time,
      durationMinutes: 30,
      withMeet,
    });
    const meetLink = withMeet ? (event.meetLink ?? (await createMeetLink(input.date, input.time))) : undefined;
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

export const googleCoverage: CoverageProvider = mockCoverage;
