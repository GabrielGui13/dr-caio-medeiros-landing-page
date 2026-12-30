"use server";

import { serviceAreas } from "@/config/service-area";
import { bookingSchema } from "../schemas/booking";
import { getServices } from "../services";
import { checkCoverage } from "../services/coverage";
import { minutesApart } from "../services/slots";
import type { BookingInput, CreateBookingResponse, FieldErrors } from "../types";

/* Valida com o mesmo zod do formulário e cria o pedido/consulta. Nunca confia no navegador. */
export async function createBookingAction(input: BookingInput): Promise<CreateBookingResponse> {
  const parsed = bookingSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: FieldErrors = {};
    for (const issue of parsed.error.issues) {
      if (issue.path[0] === "details" && typeof issue.path[1] === "string") {
        const key = issue.path[1] as keyof FieldErrors;
        fieldErrors[key] ??= issue.message;
      }
    }
    return {
      ok: false,
      error: "Confira os campos destacados e tente de novo.",
      fieldErrors,
    };
  }

  // Visita em casa: o CEP precisa estar na área atendida (a mesma lista da etapa 1)
  if (parsed.data.type === "home" && !checkCoverage(parsed.data.cep, serviceAreas).covered) {
    return { ok: false, error: "Esse CEP ainda não está na área atendida em casa. Volte à primeira etapa e confira." };
  }

  try {
    const { availability, booking } = getServices();
    // O horário precisa continuar livre no momento do envio. Se não estiver, já devolve os
    // próximos livres para a pessoa trocar ali mesmo, sem perder o que preencheu.
    const { slots } = await availability.getSlots(parsed.data.date, parsed.data.type);
    if (!slots.some((s) => s.time === parsed.data.time && s.available)) {
      // Primeiro os livres do mesmo dia; completa com os próximos da agenda
      const { type, date } = parsed.data;
      // Mesmo dia, do mais perto para o mais longe do horário escolhido
      const sameDay = slots
        .filter((s) => s.available)
        .sort((a, b) => minutesApart(a.time, parsed.data.time) - minutesApart(b.time, parsed.data.time))
        .map((s) => ({ type, date, time: s.time }));
      const next = sameDay.length >= 4 ? [] : await availability.getNextSlots([type], 6).catch(() => []);
      const alternatives = [...sameDay, ...next.filter((n) => n.date !== date)].slice(0, 4);
      return {
        ok: false,
        error: "Esse horário acabou de ser ocupado por outra pessoa. Escolha outro logo abaixo: os seus dados continuam preenchidos.",
        alternatives,
      };
    }
    const result = await booking.createBooking(parsed.data as BookingInput);
    return { ok: true, result };
  } catch (error) {
    console.error("createBookingAction", error);
    return {
      ok: false,
      error: "Não foi possível enviar agora. Tente de novo em instantes ou fale pelo WhatsApp.",
    };
  }
}
