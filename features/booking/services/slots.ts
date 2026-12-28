/*
 * Cálculo dos horários livres a partir da grade de atendimento e dos períodos ocupados.
 * Puro (sem rede nem dependências) para ser testado com `yarn test`.
 * Datas: "2026-10-21"; meses: "2026-10"; horas: "09:00", sempre no fuso da agenda.
 */
import type { ScheduleRule } from "@/config/schedule";
import type { DayAvailability, Slot } from "../types";

export type Interval = { start: Date; end: Date };

const pad = (n: number) => String(n).padStart(2, "0");

/** Partes da data/hora de `instant` no fuso `timeZone` */
function partsIn(instant: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(instant);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return { year: get("year"), month: get("month"), day: get("day"), hour: get("hour"), minute: get("minute"), second: get("second") };
}

/** Diferença (ms) entre o relógio do fuso e o UTC no instante dado */
function offsetMs(instant: Date, timeZone: string) {
  const p = partsIn(instant, timeZone);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return asUtc - Math.floor(instant.getTime() / 1000) * 1000;
}

/** "2026-10-21" + "09:00" no fuso da agenda → instante real */
export function zonedTime(date: string, time: string, timeZone: string): Date {
  const [y, m, d] = date.split("-").map(Number);
  const [h, min] = time.split(":").map(Number);
  const guess = Date.UTC(y, m - 1, d, h, min);
  // Duas passadas acertam também os dias de troca de horário de verão
  const first = guess - offsetMs(new Date(guess), timeZone);
  return new Date(guess - offsetMs(new Date(first), timeZone));
}

/** Data de hoje ("2026-10-18") no fuso da agenda */
export function todayIn(timeZone: string, now: Date = new Date()): string {
  const p = partsIn(now, timeZone);
  return `${p.year}-${pad(p.month)}-${pad(p.day)}`;
}

export function daysInMonth(month: string) {
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

/** "2026-10" + 2 → "2026-12" */
export function addMonths(month: string, delta: number) {
  const [y, m] = month.split("-").map(Number);
  const d = new Date(Date.UTC(y, m - 1 + delta, 1));
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}`;
}

const weekdayOf = (date: string) => new Date(`${date}T12:00:00Z`).getUTCDay();

const overlaps = (a: Interval, b: Interval) => a.start < b.end && a.end > b.start;

export type SlotContext = {
  rule: ScheduleRule;
  /** Períodos ocupados na agenda (já em instantes reais) */
  busy: readonly Interval[];
  now: Date;
  timeZone: string;
  minNoticeHours: number;
};

/** Horários do dia segundo a grade; `available` = fora de períodos ocupados e com antecedência mínima */
export function buildSlots(date: string, ctx: SlotContext): Slot[] {
  const { rule, busy, now, timeZone, minNoticeHours } = ctx;
  if (!rule.weekdays.includes(weekdayOf(date))) return [];
  const earliest = now.getTime() + minNoticeHours * 3_600_000;
  const make = (times: readonly string[], period: Slot["period"]): Slot[] =>
    times.map((time) => {
      const start = zonedTime(date, time, timeZone);
      const blocked: Interval = {
        start: new Date(start.getTime() - rule.bufferMinutes * 60_000),
        end: new Date(start.getTime() + (rule.durationMinutes + rule.bufferMinutes) * 60_000),
      };
      const available = start.getTime() >= earliest && !busy.some((b) => overlaps(blocked, b));
      return { time, period, available };
    });
  return [...make(rule.morning, "morning"), ...make(rule.afternoon, "afternoon")];
}

/** Estado de cada dia do mês: passado, sem horário livre ou disponível */
export function buildMonthDays(month: string, ctx: SlotContext): DayAvailability[] {
  const today = todayIn(ctx.timeZone, ctx.now);
  return Array.from({ length: daysInMonth(month) }, (_, i) => {
    const date = `${month}-${pad(i + 1)}`;
    if (date < today) return { date, status: "past" as const };
    const free = buildSlots(date, ctx).some((s) => s.available);
    return { date, status: free ? ("available" as const) : ("full" as const) };
  });
}

/** Intervalo [início, fim) de um dia ou mês inteiro no fuso da agenda, para consultar a agenda */
export function dayRange(date: string, timeZone: string): Interval {
  const next = new Date(`${date}T12:00:00Z`);
  next.setUTCDate(next.getUTCDate() + 1);
  return { start: zonedTime(date, "00:00", timeZone), end: zonedTime(next.toISOString().slice(0, 10), "00:00", timeZone) };
}

export function monthRange(month: string, timeZone: string): Interval {
  return { start: zonedTime(`${month}-01`, "00:00", timeZone), end: zonedTime(`${addMonths(month, 1)}-01`, "00:00", timeZone) };
}
