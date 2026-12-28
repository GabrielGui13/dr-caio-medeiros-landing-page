/*
 * Valor da consulta a partir do tipo, do dia e do horário (regras e valores em config/pricing.ts).
 * Puro: roda igual no navegador (mostrador do horário) e no servidor (agenda e confirmação).
 */
// Caminho relativo com .ts: o teste (node --test) roda este arquivo sem o alias @/
import { formatPrice, pricing } from "../../config/pricing.ts";
import type { BookingType } from "./types";

export type PriceBand = "video" | "diasUteis" | "noturna" | "fimDeSemana" | "feriado" | "madrugada";

export type Price = {
  value: number;
  /** "R$ 350" */
  text: string;
  band: PriceBand;
  /** Explicação curta: "Fim de semana", "Feriado: Finados" */
  reason: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Domingo de Páscoa (algoritmo de Meeus/Jones/Butcher) */
function easter(year: number) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return Date.UTC(year, month - 1, day);
}

const NATIONAL: Record<string, string> = {
  "01-01": "Confraternização Universal",
  "04-21": "Tiradentes",
  "05-01": "Dia do Trabalho",
  "09-07": "Independência",
  "10-12": "Nossa Senhora Aparecida",
  "11-02": "Finados",
  "11-15": "Proclamação da República",
  "11-20": "Consciência Negra",
  "12-25": "Natal",
};

/** Nome do feriado na data ("2026-11-02" → "Finados"), ou undefined */
export function holidayName(date: string): string | undefined {
  const year = Number(date.slice(0, 4));
  const md = date.slice(5);
  if (NATIONAL[md]) return NATIONAL[md];
  const local = pricing.holidays.find((h) => h.date === md || h.date === date);
  if (local) return local.name;
  const e = easter(year);
  const offset = (days: number) => {
    const d = new Date(e + days * 86_400_000);
    return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
  };
  if (date === offset(-48) || date === offset(-47)) return "Carnaval";
  if (date === offset(-2)) return "Sexta-feira Santa";
  if (date === offset(60)) return "Corpus Christi";
  return undefined;
}

const weekdayOf = (date: string) => new Date(`${date}T12:00:00Z`).getUTCDay();

const make = (value: number, band: PriceBand, reason: string): Price => ({ value, text: formatPrice(value), band, reason });

/**
 * Valor da consulta. Sem `time`, devolve o valor do dia sem contar a faixa da noite/madrugada
 * (para mostrar "Neste dia: R$ 350" antes de escolher o horário).
 */
export function bookingPrice(type: BookingType, date: string, time?: string): Price {
  if (type !== "home") return make(pricing.video, "video", "Valor fixo");
  const { home, hours } = pricing;
  const holiday = holidayName(date);
  if (holiday) return make(home.feriadoOuMadrugada, "feriado", `Feriado: ${holiday}`);
  if (time && (time >= hours.madrugadaComeca || time < hours.madrugadaTermina)) {
    return make(home.feriadoOuMadrugada, "madrugada", "Madrugada");
  }
  const weekday = weekdayOf(date);
  if (weekday === 0 || weekday === 6) return make(home.fimDeSemana, "fimDeSemana", "Fim de semana");
  if (time && time >= hours.noite) return make(home.noturna, "noturna", "Noturna");
  return make(home.diasUteis, "diasUteis", "Dia útil");
}
