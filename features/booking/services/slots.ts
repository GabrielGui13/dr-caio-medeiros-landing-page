/*
 * Cálculo dos horários livres a partir da grade de atendimento e dos períodos ocupados.
 * Puro (sem rede nem dependências) para ser testado com `yarn test`.
 * Datas: "2026-10-21"; meses: "2026-10"; horas: "09:00", sempre no fuso da agenda.
 */
import type { ScheduleRule } from "@/config/schedule";
import type { BookingType, DayAvailability, NextSlot, Slot } from "../types";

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

/** Minutos entre dois horários "HH:MM" (para ordenar alternativas pela proximidade) */
export function minutesApart(a: string, b: string) {
  const m = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
  return Math.abs(m(a) - m(b));
}

/** Horários de início da grade para o dia (todos os blocos daquele dia da semana, em ordem) */
export function gridTimes(date: string, rule: ScheduleRule): string[] {
  const weekday = weekdayOf(date);
  const times = rule.blocks.filter((b) => b.weekdays.includes(weekday)).flatMap((b) => b.times);
  return [...new Set(times)].sort();
}

/** Horários do dia segundo a grade; `available` = fora de períodos ocupados e com antecedência mínima */
export function buildSlots(date: string, ctx: SlotContext): Slot[] {
  const { rule, busy, now, timeZone, minNoticeHours } = ctx;
  const earliest = now.getTime() + minNoticeHours * 3_600_000;
  return gridTimes(date, rule).map((time) => {
    const start = zonedTime(date, time, timeZone);
    const blocked: Interval = {
      start: new Date(start.getTime() - rule.bufferMinutes * 60_000),
      end: new Date(start.getTime() + (rule.durationMinutes + rule.bufferMinutes) * 60_000),
    };
    const available = start.getTime() >= earliest && !busy.some((b) => overlaps(blocked, b));
    const period: Slot["period"] =
      time < "06:00" ? "dawn" : time < "12:00" ? "morning" : time < "18:00" ? "afternoon" : "night";
    return { time, period, available };
  });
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

/** Soma dias a uma data ("2026-10-31" + 1 = "2026-11-01") */
export function addDays(date: string, delta: number) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + delta);
  return d.toISOString().slice(0, 10);
}

/**
 * Próximos horários livres de vários tipos, a partir de `from`, olhando até `days` dias.
 * Garante o primeiro de cada tipo (se houver) e completa com os mais cedo; volta em ordem
 * cronológica. Ex.: [home 09:00, video 14:00, home amanhã 10:00].
 */
export function pickNextSlots(
  from: string,
  days: number,
  types: readonly BookingType[],
  slotsFor: (date: string, type: BookingType) => Slot[],
  limit: number,
): NextSlot[] {
  const all: NextSlot[] = [];
  for (let i = 0; i < days; i++) {
    const date = addDays(from, i);
    for (const type of types) {
      for (const s of slotsFor(date, type)) if (s.available) all.push({ type, date, time: s.time });
    }
  }
  const key = (s: NextSlot) => `${s.date} ${s.time}`;
  all.sort((a, b) => key(a).localeCompare(key(b)) || types.indexOf(a.type) - types.indexOf(b.type));
  const picked: NextSlot[] = [];
  for (const type of types) {
    const first = all.find((s) => s.type === type);
    if (first && picked.length < limit) picked.push(first);
  }
  for (const s of all) {
    if (picked.length >= limit) break;
    // O mesmo horário em dois tipos aparece uma vez só
    if (!picked.some((p) => key(p) === key(s))) picked.push(s);
  }
  return picked.sort((a, b) => key(a).localeCompare(key(b)));
}
