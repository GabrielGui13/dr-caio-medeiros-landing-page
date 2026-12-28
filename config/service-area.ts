/*
 * Área do atendimento em casa, usada com a agenda real (BOOKING_PROVIDER=google).
 * VALORES PROVISÓRIOS (iguais aos de teste): trocar pelos bairros e CEPs que o Dr. Caio atende.
 *
 * O paciente digita o CEP ou o nome do bairro na etapa 1:
 *  - CEP: atendido se começar com um dos prefixos abaixo (5 dígitos = mais preciso, 3 = região).
 *  - Bairro: atendido se o nome estiver na lista (sem diferença de acento ou maiúscula).
 */
export const serviceArea = {
  /** Prefixo do CEP (só dígitos) → nome da região mostrado ao paciente */
  cepPrefixes: {
    "590": "Centro",
    "592": "Tirol",
  } as Record<string, string>,
  neighborhoods: ["Centro", "Tirol", "Petrópolis", "Lagoa Nova"],
} as const;
