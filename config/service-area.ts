/*
 * ONDE O DR. CAIO ATENDE EM CASA. Edite só esta lista.
 * Vale para o site inteiro: a verificação "Atende no seu bairro?" da Início e a etapa 1 do agendamento.
 *
 * Cada região tem um nome (mostrado ao paciente: "Sim, atendemos em Tirol") e duas formas de
 * reconhecer o endereço. Basta uma bater:
 *
 *   ceps: lista de regras de CEP, em qualquer combinação:
 *     "590"                       → todo CEP que começa com 590 (a região inteira)
 *     "59020"                     → todo CEP que começa com 59020 (mais preciso)
 *     "59022-120"                 → só esse CEP
 *     "59010-000 a 59025-999"     → uma faixa de CEPs (do primeiro ao último, inclusive)
 *
 *   bairros: nomes digitados pelo paciente (acento e maiúsculas não importam).
 *
 * Se o mesmo CEP cair em mais de uma região, vale a regra mais específica (a mais longa).
 * Dica: a faixa de CEP de um bairro aparece em https://buscacepinter.correios.com.br
 *
 * VALORES PROVISÓRIOS (são os de teste do site): troque pelas regiões reais do Dr. Caio.
 */

export type ServiceArea = {
  /** Nome mostrado ao paciente */
  name: string;
  ceps: readonly string[];
  bairros: readonly string[];
};

export const serviceAreas: readonly ServiceArea[] = [
  {
    name: "Centro",
    ceps: ["590"],
    bairros: ["Centro"],
  },
  {
    name: "Tirol",
    ceps: ["592"],
    bairros: ["Tirol", "Petrópolis", "Lagoa Nova"],
  },
];
