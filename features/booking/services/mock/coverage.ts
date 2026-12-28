import { onlyDigits } from "@/lib/masks";
import type { CoverageProvider } from "../booking";
import { COVERED_CEP_PREFIXES, COVERED_NEIGHBORHOODS, MOCK_LATENCY, wait } from "./data";

const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

/*
 * Cobertura simulada. CEPs de teste:
 *  - 59000-000 (Centro) e 59200-000 (Tirol): atendidos
 *  - qualquer outro, como 01310-100: fora da área
 * Bairros atendidos: Centro, Tirol, Petrópolis, Lagoa Nova (qualquer outro está fora).
 */
export const mockCoverage: CoverageProvider = {
  async checkCoverage(query) {
    await wait(MOCK_LATENCY.coverage);
    if (/\d/.test(query)) {
      const area = COVERED_CEP_PREFIXES[onlyDigits(query).slice(0, 3)];
      return area ? { covered: true, area } : { covered: false };
    }
    const found = COVERED_NEIGHBORHOODS.find((n) => normalize(n) === normalize(query));
    return found ? { covered: true, area: found } : { covered: false };
  },
};
