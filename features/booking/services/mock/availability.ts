import { schedule } from "@/config/schedule";
import type { AvailabilityProvider } from "../availability";
import { addMonths, buildMonthDays, buildSlots, pickNextSlots, todayIn } from "../slots";
import type { BookingType } from "../../types";
import { MOCK_LATENCY, mockBooked, wait } from "./data";

const { timeZone, minNoticeHours, monthsAhead } = schedule;

const today = () => todayIn(timeZone);
const firstMonth = () => today().slice(0, 7);
const lastMonth = () => addMonths(firstMonth(), monthsAhead - 1);

const context = (type: BookingType) => ({
  rule: schedule.rules[type],
  busy: mockBooked,
  now: new Date(),
  timeZone,
  minNoticeHours,
});

/* Mesma conta da agenda real (grade − ocupados − antecedência), com a agenda vazia */
export const mockAvailability: AvailabilityProvider = {
  async getToday() {
    return today();
  },

  async getAvailableDays(month, type = "home") {
    await wait(MOCK_LATENCY.availability);
    const inWindow = month >= firstMonth() && month <= lastMonth();
    const ctx = context(type);
    return {
      month,
      today: today(),
      days: buildMonthDays(month, inWindow ? ctx : { ...ctx, rule: { ...ctx.rule, blocks: [] } }),
      hasPrevious: month > firstMonth(),
      hasNext: month < lastMonth(),
    };
  },

  async getSlots(date, type) {
    await wait(MOCK_LATENCY.slots);
    if (date < today() || date.slice(0, 7) > lastMonth()) return { date, slots: [] };
    return { date, slots: buildSlots(date, context(type)) };
  },

  async getNextSlots(types, limit) {
    await wait(MOCK_LATENCY.slots);
    return pickNextSlots(today(), 14, types, (date, type) => buildSlots(date, context(type)), limit);
  },
};

