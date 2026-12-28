import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { bookingPrice, holidayName } from "./pricing.ts";

describe("valor da consulta", () => {
  it("dia útil à tarde é o valor base", () => {
    assert.equal(bookingPrice("home", "2026-10-20", "14:00").value, 250);
  });
  it("sábado e domingo cobram o valor de fim de semana", () => {
    assert.equal(bookingPrice("home", "2026-10-24", "14:00").value, 350);
    assert.equal(bookingPrice("home", "2026-10-25").value, 350);
  });
  it("noite em dia útil e madrugada", () => {
    assert.equal(bookingPrice("home", "2026-10-20", "19:00").value, 300);
    assert.equal(bookingPrice("home", "2026-10-20", "23:00").value, 300);
    assert.equal(bookingPrice("home", "2026-10-20", "00:00").value, 400);
    assert.equal(bookingPrice("home", "2026-10-20", "05:00").value, 400);
  });
  it("feriado vence o dia da semana, e vídeo tem valor fixo", () => {
    assert.equal(bookingPrice("home", "2026-11-02", "14:00").value, 400);
    assert.equal(bookingPrice("video", "2026-11-02", "14:00").value, 100);
  });
  it("feriados móveis e locais", () => {
    assert.equal(holidayName("2027-03-26"), "Sexta-feira Santa");
    assert.equal(holidayName("2027-02-08"), "Carnaval");
    assert.equal(holidayName("2027-05-27"), "Corpus Christi");
    assert.equal(holidayName("2027-11-21"), "Nossa Senhora da Apresentação (Natal)");
    assert.equal(holidayName("2026-10-20"), undefined);
  });
});
