"use server";

import { bookingSchema } from "../schemas/booking";
import { getServices } from "../services";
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

  try {
    const { availability, booking } = getServices();
    // O horário precisa continuar livre no momento do envio
    const { slots } = await availability.getSlots(parsed.data.date, parsed.data.type);
    if (!slots.some((s) => s.time === parsed.data.time && s.available)) {
      return {
        ok: false,
        error: "Esse horário acabou de ser ocupado. Volte e escolha outro horário.",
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
