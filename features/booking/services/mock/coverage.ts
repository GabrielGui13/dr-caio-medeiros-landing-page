import { serviceAreas } from "@/config/service-area";
import type { CoverageProvider } from "../booking";
import { checkCoverage } from "../coverage";
import { MOCK_LATENCY, wait } from "./data";

/*
 * Cobertura no modo de teste: as mesmas regras de config/service-area.ts, com a espera
 * simulada. Com os valores provisórios: 59000-000 (Centro) e 59200-000 (Tirol) são
 * atendidos; 01310-100 fica fora.
 */
export const mockCoverage: CoverageProvider = {
  async checkCoverage(query) {
    await wait(MOCK_LATENCY.coverage);
    return checkCoverage(query, serviceAreas);
  },
};
