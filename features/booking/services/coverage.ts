import type { ServiceArea } from "@/config/service-area";
import type { CoverageResult } from "../types";

/*
 * Verificação de área atendida (pura): compara CEP ou bairro com as regras de
 * config/service-area.ts. Usada pelos dois modos (mock e google).
 */

const digits = (s: string) => s.replace(/\D/g, "");

const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

type CepRule = { area: string; specificity: number; matches: (cep: string) => boolean };

/** Converte uma regra escrita na config ("590", "59022-120", "59010-000 a 59025-999") */
export function parseCepRule(rule: string, area: string): CepRule {
  const range = rule.split(/\s+a\s+/i);
  if (range.length === 2) {
    const [from, to] = range.map(digits);
    if (from.length !== 8 || to.length !== 8 || from > to) {
      throw new Error(`Faixa de CEP inválida em "${area}": "${rule}" (use "00000-000 a 00000-000")`);
    }
    // Faixa vale como 8 dígitos de precisão menos o tamanho do intervalo
    return { area, specificity: 8 - Math.log10(Number(to) - Number(from) + 1), matches: (cep) => cep >= from && cep <= to };
  }
  const prefix = digits(rule);
  if (prefix.length === 0 || prefix.length > 8) {
    throw new Error(`Regra de CEP inválida em "${area}": "${rule}"`);
  }
  return { area, specificity: prefix.length, matches: (cep) => cep.startsWith(prefix) };
}

export function checkCoverage(query: string, areas: readonly ServiceArea[]): CoverageResult {
  if (/\d/.test(query)) {
    const cep = digits(query);
    const match = areas
      .flatMap((a) => a.ceps.map((r) => parseCepRule(r, a.name)))
      .filter((r) => r.matches(cep))
      .sort((a, b) => b.specificity - a.specificity)[0];
    return match ? { covered: true, area: match.area } : { covered: false };
  }
  const wanted = normalize(query);
  const area = areas.find((a) => (a.bairros ?? []).some((b) => normalize(b) === wanted));
  if (!area) return { covered: false };
  // Mostra o bairro como está escrito na config
  return { covered: true, area: area.bairros?.find((b) => normalize(b) === wanted) ?? area.name };
}
