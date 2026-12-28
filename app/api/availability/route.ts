import type { NextRequest } from "next/server";
import { z } from "zod";

import { bookingTypes } from "@/content/booking";
import { getServices } from "@/features/booking/services";

/** "current" = mês de hoje segundo o serviço */
const monthSchema = z.union([z.literal("current"), z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/)]);
const dateSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/);
const typeSchema = z.enum(["home", "video", "clinic"]);

/*
 * GET /api/availability?month=2026-10&type=home  -> dias do mês (month=current: o mês de hoje)
 * GET /api/availability?date=2026-10-21&type=home -> horários do dia
 * GET /api/availability?next=3                   -> próximos horários livres (Início), dos tipos oferecidos
 */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const { availability } = getServices();
  try {
    const next = params.get("next");
    if (next !== null) {
      const n = z.coerce.number().int().min(1).max(6).safeParse(next);
      if (!n.success) return Response.json({ error: "Parâmetros inválidos." }, { status: 400 });
      // &type=home: só daquele tipo (alternativas na etapa 3); sem tipo: todos os oferecidos (Início)
      const only = bookingTypes.find((t) => t === params.get("type"));
      const [today, slots] = await Promise.all([
        availability.getToday(),
        availability.getNextSlots(only ? [only] : bookingTypes, n.data),
      ]);
      return Response.json({ today, slots }, { headers: { "Cache-Control": "no-store" } });
    }
    const date = params.get("date");
    if (date !== null) {
      const d = dateSchema.safeParse(date);
      const t = typeSchema.safeParse(params.get("type") ?? "home");
      if (!d.success || !t.success) return Response.json({ error: "Parâmetros inválidos." }, { status: 400 });
      return Response.json(await availability.getSlots(d.data, t.data), { headers: { "Cache-Control": "no-store" } });
    }
    const month = monthSchema.safeParse(params.get("month"));
    if (!month.success) return Response.json({ error: "Parâmetros inválidos." }, { status: 400 });
    const type = typeSchema.safeParse(params.get("type") ?? "home");
    if (!type.success) return Response.json({ error: "Parâmetros inválidos." }, { status: 400 });
    const target = month.data === "current" ? (await availability.getToday()).slice(0, 7) : month.data;
    return Response.json(await availability.getAvailableDays(target, type.data), { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("GET /api/availability", error);
    return Response.json({ error: "Agenda indisponível no momento." }, { status: 502 });
  }
}
