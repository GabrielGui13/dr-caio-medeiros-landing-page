import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { ScheduleRule } from "@/config/schedule";
import { addMonths, buildMonthDays, buildSlots, dayRange, todayIn, zonedTime, type SlotContext, addDays, pickNextSlots, minutesApart } from "./slots.ts";

const TZ = "America/Sao_Paulo";

const rule: ScheduleRule = {
  blocks: [{ weekdays: [1, 2, 3, 4, 5], times: ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00"] }],
  durationMinutes: 60,
  bufferMinutes: 30,
};

const at = (iso: string) => new Date(iso);

const ctx = (overrides: Partial<SlotContext> = {}): SlotContext => ({
  rule,
  busy: [],
  // Domingo, 18/10/2026, 10:00 em Brasília
  now: at("2026-10-18T13:00:00Z"),
  timeZone: TZ,
  minNoticeHours: 12,
  ...overrides,
});

const free = (date: string, c: SlotContext) =>
  buildSlots(date, c)
    .filter((s) => s.available)
    .map((s) => s.time);

describe("fuso horário", () => {
  it("converte horário de Brasília para UTC (UTC−3)", () => {
    assert.equal(zonedTime("2026-10-21", "09:00", TZ).toISOString(), "2026-10-21T12:00:00.000Z");
  });

  it("calcula hoje no fuso da agenda, não no UTC", () => {
    // 01:30 UTC de 19/10 ainda é 18/10 em Brasília
    assert.equal(todayIn(TZ, at("2026-10-19T01:30:00Z")), "2026-10-18");
  });

  it("intervalo do dia vai de 00:00 a 00:00 do dia seguinte", () => {
    const r = dayRange("2026-10-31", TZ);
    assert.equal(r.start.toISOString(), "2026-10-31T03:00:00.000Z");
    assert.equal(r.end.toISOString(), "2026-11-01T03:00:00.000Z");
  });

  it("soma meses virando o ano", () => {
    assert.equal(addMonths("2026-11", 2), "2027-01");
  });
});

describe("buildSlots", () => {
  it("dia fora da grade (domingo) não tem horários", () => {
    assert.deepEqual(buildSlots("2026-10-25", ctx()), []);
  });

  it("sem eventos na agenda, todos os horários da grade ficam livres", () => {
    assert.deepEqual(free("2026-10-21", ctx()), ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00"]);
  });

  it("separa manhã e tarde", () => {
    const slots = buildSlots("2026-10-21", ctx());
    assert.equal(slots.find((s) => s.time === "11:00")?.period, "morning");
    assert.equal(slots.find((s) => s.time === "14:00")?.period, "afternoon");
  });

  it("evento na agenda bloqueia o horário e os vizinhos dentro da folga de deslocamento", () => {
    // Ocupado 10:00–11:00: bloqueia 09:00 (termina 10:00 + 30 de folga), 10:00 e 11:00 (começa 10:30 com a folga)
    const busy = [{ start: zonedTime("2026-10-21", "10:00", TZ), end: zonedTime("2026-10-21", "11:00", TZ) }];
    assert.deepEqual(free("2026-10-21", ctx({ busy })), ["08:00", "14:00", "15:00"]);
  });

  it("sem folga, só o horário que coincide fica ocupado", () => {
    const busy = [{ start: zonedTime("2026-10-21", "10:00", TZ), end: zonedTime("2026-10-21", "11:00", TZ) }];
    const c = ctx({ busy, rule: { ...rule, bufferMinutes: 0 } });
    assert.deepEqual(free("2026-10-21", c), ["08:00", "09:00", "11:00", "14:00", "15:00"]);
  });

  it("respeita a antecedência mínima", () => {
    // Segunda 19/10 às 07:00 (Brasília) com 12h de antecedência: só a partir das 19:00
    const c = ctx({ now: at("2026-10-19T10:00:00Z") });
    assert.deepEqual(free("2026-10-19", c), []);
    assert.deepEqual(free("2026-10-20", c), ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00"]);
  });
});

describe("buildMonthDays", () => {
  it("marca passados, dias sem horário e disponíveis", () => {
    const allDay = { start: zonedTime("2026-10-22", "00:00", TZ), end: zonedTime("2026-10-23", "00:00", TZ) };
    const days = buildMonthDays("2026-10", ctx({ busy: [allDay] }));
    const status = (d: number) => days[d - 1].status;
    assert.equal(days.length, 31);
    assert.equal(status(17), "past");
    assert.equal(status(18), "full"); // hoje, domingo
    assert.equal(status(19), "available");
    assert.equal(status(22), "full"); // dia inteiro ocupado na agenda
    assert.equal(status(24), "full"); // sábado
  });
});

it("addDays vira o mês e o ano", () => {
  assert.equal(addDays("2026-10-31", 1), "2026-11-01");
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
});

it("pickNextSlots garante um de cada tipo e devolve em ordem", () => {
  const free = (times: string[]) => times.map((time) => ({ time, period: "morning" as const, available: true }));
  const grid: Record<string, Record<string, string[]>> = {
    "2026-10-19": { home: ["08:00", "09:00", "10:00"], video: [] },
    "2026-10-20": { home: ["08:00"], video: ["11:00"] },
  };
  const got = pickNextSlots("2026-10-19", 3, ["home", "video"], (d, t) => free(grid[d]?.[t] ?? []), 3);
  assert.deepEqual(got, [
    { type: "home", date: "2026-10-19", time: "08:00" },
    { type: "home", date: "2026-10-19", time: "09:00" },
    { type: "video", date: "2026-10-20", time: "11:00" },
  ]);
});

it("pickNextSlots ignora ocupados e não repete o mesmo horário", () => {
  const slots = [
    { time: "08:00", period: "morning" as const, available: false },
    { time: "09:00", period: "morning" as const, available: true },
  ];
  const got = pickNextSlots("2026-10-19", 1, ["home", "video"], () => slots, 3);
  assert.deepEqual(got, [
    { type: "home", date: "2026-10-19", time: "09:00" },
    { type: "video", date: "2026-10-19", time: "09:00" },
  ]);
});

describe("alternativas", () => {
  it("ordena pela proximidade do horário escolhido", () => {
    const times = ["00:00", "01:00", "13:00", "17:00", "18:00"];
    const sorted = [...times].sort((a, b) => minutesApart(a, "16:00") - minutesApart(b, "16:00"));
    assert.deepEqual(sorted.slice(0, 3), ["17:00", "18:00", "13:00"]);
  });
});
