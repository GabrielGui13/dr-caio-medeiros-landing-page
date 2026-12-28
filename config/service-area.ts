/*
 * ONDE O DR. CAIO ATENDE EM CASA. Edite só esta lista.
 * Vale para o site inteiro: "Atende no seu bairro?" da Início e a etapa 1 do agendamento.
 * O paciente digita só o CEP; o nome da região aparece na resposta ("Sim, o Dr. Caio atende em Ponta Negra").
 *
 * Regras de CEP, em qualquer combinação:
 *   "59090"                     → todo CEP que começa com 59090
 *   "59080-005"                 → só esse CEP
 *   "59010-000 a 59025-999"     → uma faixa de CEPs (do primeiro ao último, inclusive)
 * Se o mesmo CEP cair em mais de uma região, vale a regra mais específica.
 *
 * Fase inicial: Ponta Negra, Capim Macio e Nova Parnamirim.
 * Os CEPs saíram da lista de ruas de cada bairro (cepsbrasil.com.br, dez. 2026):
 *   - Ponta Negra: todas as ruas começam com 59090, 59091, 59092 ou 59094.
 *   - Capim Macio: 59078 e 59082 são só dele; o 59080 é dividido com Neópolis,
 *     então entram só os CEPs de Capim Macio, um por um.
 *   - Nova Parnamirim: todas as ruas começam com 59150 a 59153.
 * Para conferir um CEP: https://buscacepinter.correios.com.br
 */

export type ServiceArea = {
  /** Nome mostrado ao paciente */
  name: string;
  ceps: readonly string[];
  /** Nomes de bairro aceitos na busca (hoje a busca é só por CEP) */
  bairros?: readonly string[];
};

/** Texto pronto com os bairros atendidos, para usar nos textos do site */
export const serviceAreaNames = "Ponta Negra, Capim Macio e Nova Parnamirim";

export const serviceAreas: readonly ServiceArea[] = [
  {
    name: "Ponta Negra",
    ceps: ["59090", "59091", "59092", "59094"],
  },
  {
    name: "Capim Macio",
    ceps: [
      "59078",
      "59082",
      // Ruas de Capim Macio no 59080 (o restante do 59080 é Neópolis)
      "59080-000", "59080-005", "59080-010", "59080-015", "59080-020", "59080-030", "59080-040",
      "59080-050", "59080-055", "59080-060", "59080-062", "59080-070", "59080-072", "59080-075",
      "59080-085", "59080-090", "59080-095", "59080-097", "59080-098", "59080-100", "59080-101",
      "59080-105", "59080-900", "59080-971",
    ],
  },
  {
    name: "Nova Parnamirim",
    ceps: ["59150", "59151", "59152", "59153"],
  },
];
