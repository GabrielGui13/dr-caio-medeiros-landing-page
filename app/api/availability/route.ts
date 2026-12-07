import type { NextRequest } from "next/server";
import { z } from "zod";

import { getServices } from "@/features/booking/services";

const monthSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);
const dateSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/);
const typeSchema = z.enum(["home", "video", "clinic"]);

/*
 * GET /api/availability?month=2026-10            -> dias do mês
 * GET /api/availability?date=2026-10-21&type=home -> horários do dia
 */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const { availability } = getServices();
  try {
    const date = params.get("date");
    if (date !== null) {
      const d = dateSchema.safeParse(date);
      const t = typeSchema.safeParse(params.get("type") ?? "home");
      if (!d.success || !t.success) return Response.json({ error: "Parâmetros inválidos." }, { status: 400 });
      return Response.json(await availability.getSlots(d.data, t.data));
    }
    const month = monthSchema.safeParse(params.get("month"));
    if (!month.success) return Response.json({ error: "Parâmetros inválidos." }, { status: 400 });
    return Response.json(await availability.getAvailableDays(month.data));
  } catch (error) {
    console.error("GET /api/availability", error);
    return Response.json({ error: "Agenda indisponível no momento." }, { status: 502 });
  }
}
