/*
 * Dados determinísticos do mock, iguais ao Figma.
 * "Hoje" é 18/10/2026 (constante): o navegador nunca usa new Date() para isso.
 */
export const MOCK_TODAY = "2026-10-18";

/** Latência simulada (ms) para mostrar o estado "Carregando" */
export const MOCK_LATENCY = { availability: 350, slots: 350, coverage: 600, booking: 1200 } as const;

export const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Outubro/2026: dias sem horário livre (Figma) */
export const OCTOBER_FULL_DAYS = [22, 25, 29] as const;

export const MORNING_TIMES = ["08:00", "09:00", "10:00", "11:00"] as const;
export const AFTERNOON_TIMES = ["14:00", "15:00", "16:00", "17:00"] as const;

/** Horários ocupados em todos os dias com agenda (Figma: 10:00 e 16:00) */
export const BUSY_TIMES: readonly string[] = ["10:00", "16:00"];

/** Último mês navegável no mock */
export const MOCK_LAST_MONTH = "2027-03";

/** Bairros atendidos em casa (busca por nome, sem acento e sem diferença de maiúsculas) */
export const COVERED_NEIGHBORHOODS = ["Centro", "Tirol", "Petrópolis", "Lagoa Nova"] as const;

/** CEPs atendidos: prefixos de 3 dígitos -> nome da região */
export const COVERED_CEP_PREFIXES: Record<string, string> = {
  "590": "Centro",
  "592": "Tirol",
};
