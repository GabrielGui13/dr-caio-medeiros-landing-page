/*
 * Datas em pt-BR. Trabalhamos com texto ISO ("2026-10-21" e "2026-10") para não depender do
 * fuso horário nem de `new Date()` (o servidor e o navegador chegam ao mesmo resultado).
 */

const LOCALE = "pt-BR";
const UTC = "UTC";

export const WEEKDAY_SHORT = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"] as const;

const pad = (n: number) => String(n).padStart(2, "0");

/** "2026-10-21" -> { year, month (1-12), day } */
export function parseISODate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month, day };
}

export function toISODate(year: number, month: number, day: number) {
  return `${year}-${pad(month)}-${pad(day)}`;
}

/** Mês "2026-10" de uma data ISO */
export const monthOf = (iso: string) => iso.slice(0, 7);

const toUTC = (iso: string) => {
  const { year, month, day } = parseISODate(iso);
  return new Date(Date.UTC(year, month - 1, day, 12));
};

const fmt = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(LOCALE, { timeZone: UTC, ...options });

const fullFmt = fmt({ weekday: "long", day: "numeric", month: "long" });
const fullYearFmt = fmt({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
const shortFmt = fmt({ weekday: "short", day: "numeric", month: "long" });
const monthFmt = fmt({ month: "long", year: "numeric" });

export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** "quarta-feira, 21 de outubro" */
export const formatFullDate = (iso: string) => fullFmt.format(toUTC(iso));

/** "Quarta-feira, 21 de outubro de 2026" */
export const formatFullDateWithYear = (iso: string) => capitalize(fullYearFmt.format(toUTC(iso)));

/** "Qua., 21 de outubro" */
export const formatShortDate = (iso: string) => capitalize(shortFmt.format(toUTC(iso)));

/** "Qua., 21/10" */
export function formatShortNumeric(iso: string) {
  const { month, day } = parseISODate(iso);
  const weekday = capitalize(fmt({ weekday: "short" }).format(toUTC(iso)));
  return `${weekday}, ${pad(day)}/${pad(month)}`;
}

/** "Qua., 21/10/2026" */
export function formatShortNumericWithYear(iso: string) {
  return `${formatShortNumeric(iso)}/${parseISODate(iso).year}`;
}

/** "Outubro de 2026" a partir de "2026-10" */
export const formatMonthTitle = (month: string) => capitalize(monthFmt.format(toUTC(`${month}-01`)));

/** Dia da semana (0 = domingo) */
export const weekdayOf = (iso: string) => toUTC(iso).getUTCDay();

export function daysInMonth(month: string) {
  const [year, m] = month.split("-").map(Number);
  return new Date(Date.UTC(year, m, 0)).getUTCDate();
}

/** Soma (ou subtrai) meses de "2026-10" */
export function addMonths(month: string, delta: number) {
  const [year, m] = month.split("-").map(Number);
  const d = new Date(Date.UTC(year, m - 1 + delta, 1));
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}`;
}

/** "09:00" + 15 minutos = "09:15" */
export function addMinutes(time: string, minutes: number) {
  const [h, m] = time.split(":").map(Number);
  const total = h * 60 + m + minutes;
  return `${pad(Math.floor(total / 60) % 24)}:${pad(total % 60)}`;
}

/** Hora local do navegador: "03:20" (para o "Pedido enviado") */
export const formatClock = (isoDateTime: string) =>
  new Intl.DateTimeFormat(LOCALE, { hour: "2-digit", minute: "2-digit" }).format(new Date(isoDateTime));
