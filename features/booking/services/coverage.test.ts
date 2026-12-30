import assert from "node:assert/strict";
import { test } from "node:test";

import type { ServiceArea } from "@/config/service-area";
import { checkCoverage, parseCepRule } from "./coverage.ts";

const areas: ServiceArea[] = [
  { name: "Região Norte", ceps: ["590"], bairros: ["Centro"] },
  { name: "Tirol", ceps: ["59020"], bairros: ["Tirol", "Petrópolis"] },
  { name: "Ponta Negra", ceps: ["59090-000 a 59094-999"], bairros: ["Ponta Negra"] },
  { name: "Rua X", ceps: ["59021-120"], bairros: [] },
];

test("prefixo curto cobre a região", () => {
  assert.deepEqual(checkCoverage("59000-000", areas), { covered: true, area: "Região Norte" });
});

test("regra mais específica vence (prefixo longo e CEP exato)", () => {
  assert.deepEqual(checkCoverage("59020-500", areas), { covered: true, area: "Tirol" });
  assert.deepEqual(checkCoverage("59021-120", areas), { covered: true, area: "Rua X" });
});

test("faixa de CEP inclui as pontas e vence o prefixo genérico", () => {
  assert.deepEqual(checkCoverage("59090-000", areas), { covered: true, area: "Ponta Negra" });
  assert.deepEqual(checkCoverage("59094-999", areas), { covered: true, area: "Ponta Negra" });
  assert.deepEqual(checkCoverage("59095-000", areas), { covered: true, area: "Região Norte" });
});

test("CEP fora de todas as regras", () => {
  assert.deepEqual(checkCoverage("01310-100", areas), { covered: false });
});

test("bairro sem acento e com maiúsculas", () => {
  assert.deepEqual(checkCoverage("  PETROPOLIS ", areas), { covered: true, area: "Petrópolis" });
  assert.deepEqual(checkCoverage("Lagoa Seca", areas), { covered: false });
});

test("regra mal escrita avisa com o nome da região", () => {
  assert.throws(() => parseCepRule("59099-999 a 59090-000", "Teste"), /Teste/);
  assert.throws(() => parseCepRule("abc", "Teste"), /Teste/);
});
