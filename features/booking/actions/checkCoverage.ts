"use server";

import { coverageSchema } from "../schemas/coverage";
import { getServices } from "../services";
import type { CoverageResponse } from "../types";

/* Verifica se o CEP ou bairro está na área do atendimento em casa */
export async function checkCoverageAction(query: string): Promise<CoverageResponse> {
  const parsed = coverageSchema.safeParse(query);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };
  try {
    const result = await getServices().coverage.checkCoverage(parsed.data);
    return { ok: true, result, query: parsed.data };
  } catch (error) {
    console.error("checkCoverageAction", error);
    return { ok: false, error: "Não foi possível verificar agora. Tente de novo em instantes." };
  }
}
