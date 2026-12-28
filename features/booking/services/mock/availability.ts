import { daysInMonth, monthOf, toISODate, weekdayOf, parseISODate } from "@/lib/date";
import type { AvailabilityProvider } from "../availability";
import { pickNextSlots } from "../slots";
import type { DayAvailability, Slot } from "../../types";
import {
  AFTERNOON_TIMES,
  BUSY_TIMES,
  MOCK_LAST_MONTH,
  MOCK_LATENCY,
  MOCK_TODAY,
  MORNING_TIMES,
  OCTOBER_FULL_DAYS,
  wait,
} from "./data";

/** Sem horário: domingos, os dias do Figma em outubro e, nos outros meses, todo dia 15 e fins de semana */
function isFull(date: string) {
  const { month, day } = parseISODate(date);
  if (monthOf(date) === monthOf(MOCK_TODAY)) return (OCTOBER_FULL_DAYS as readonly number[]).includes(day);
  return weekdayOf(date) === 0 || weekdayOf(date) === 6 || day === 15 || month === 12;
}

function slotsOf(date: string): Slot[] {
  if (date < MOCK_TODAY || isFull(date)) return [];
  const make = (times: readonly string[], period: Slot["period"]): Slot[] =>
    times.map((time) => ({ time, period, available: !BUSY_TIMES.includes(time) }));
  return [...make(MORNING_TIMES, "morning"), ...make(AFTERNOON_TIMES, "afternoon")];
}

export const mockAvailability: AvailabilityProvider = {
  async getToday() {
    return MOCK_TODAY;
  },

  async getAvailableDays(month) {
    await wait(MOCK_LATENCY.availability);
    const total = daysInMonth(month);
    const [year, m] = month.split("-").map(Number);
    const days: DayAvailability[] = Array.from({ length: total }, (_, i) => {
      const date = toISODate(year, m, i + 1);
      if (date < MOCK_TODAY) return { date, status: "past" };
      return { date, status: isFull(date) ? "full" : "available" };
    });
    return {
      month,
      today: MOCK_TODAY,
      days,
      hasPrevious: month > monthOf(MOCK_TODAY),
      hasNext: month < MOCK_LAST_MONTH,
    };
  },

  async getSlots(date) {
    await wait(MOCK_LATENCY.slots);
    return { date, slots: slotsOf(date) };
  },

  async getNextSlots(types, limit) {
    await wait(MOCK_LATENCY.slots);
    // No teste todos os tipos têm a mesma grade
    return pickNextSlots(MOCK_TODAY, 14, types, slotsOf, limit);
  },
};

