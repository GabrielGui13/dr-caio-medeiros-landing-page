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
 * Hoje: a Grande Natal, por município (faixas de CEP dos Correios, conferidas em ceps.io/RN/faixas-de-cep).
 * Para atender outra cidade da região metropolitana, tire o "//" da linha dela no fim da lista.
 */

export type ServiceArea = {
  /** Nome mostrado ao paciente */
  name: string;
  ceps: readonly string[];
  bairros: readonly string[];
};

export const serviceAreas: readonly ServiceArea[] = [
  {
    name: "Natal",
    ceps: ["59000-000 a 59139-999"],
    bairros: [
      "Natal",
      // Zona Norte
      "Igapó", "Lagoa Azul", "Nossa Senhora da Apresentação", "Pajuçara", "Potengi", "Redinha", "Salinas",
      // Zona Sul
      "Candelária", "Capim Macio", "Lagoa Nova", "Neópolis", "Nova Descoberta", "Pitimbu", "Ponta Negra",
      // Zona Leste
      "Alecrim", "Areia Preta", "Barro Vermelho", "Cidade Alta", "Lagoa Seca", "Mãe Luíza", "Petrópolis",
      "Praia do Meio", "Ribeira", "Rocas", "Santos Reis", "Tirol",
      // Zona Oeste
      "Bom Pastor", "Cidade da Esperança", "Cidade Nova", "Dix-Sept Rosado", "Felipe Camarão", "Guarapes",
      "Nazaré", "Nordeste", "Planalto", "Quintas",
    ],
  },
  {
    name: "Parnamirim",
    ceps: ["59140-000 a 59161-999"],
    bairros: ["Parnamirim", "Nova Parnamirim", "Emaús", "Cohabinal", "Passagem de Areia", "Pium", "Cotovelo"],
  },
  { name: "São Gonçalo do Amarante", ceps: ["59290-000 a 59299-999"], bairros: ["São Gonçalo do Amarante"] },
  { name: "Macaíba", ceps: ["59280-000 a 59289-999"], bairros: ["Macaíba"] },
  { name: "Extremoz", ceps: ["59575-000 a 59577-999"], bairros: ["Extremoz", "Genipabu", "Pitangui"] },
  // { name: "Ceará-Mirim", ceps: ["59570-000 a 59574-999"], bairros: ["Ceará-Mirim"] },
  // { name: "São José de Mipibu", ceps: ["59162-000 a 59163-999"], bairros: ["São José de Mipibu"] },
  // { name: "Nísia Floresta", ceps: ["59164-000 a 59167-999"], bairros: ["Nísia Floresta"] },
  // { name: "Monte Alegre", ceps: ["59182-000 a 59183-999"], bairros: ["Monte Alegre"] },
  // { name: "Vera Cruz", ceps: ["59184-000 a 59184-999"], bairros: ["Vera Cruz"] },
  // { name: "Maxaranguape", ceps: ["59580-000 a 59581-999"], bairros: ["Maxaranguape"] },
  // { name: "Ielmo Marinho", ceps: ["59490-000 a 59499-999"], bairros: ["Ielmo Marinho"] },
  // { name: "Arez", ceps: ["59170-000 a 59172-999"], bairros: ["Arez"] },
  // { name: "Goianinha", ceps: ["59173-000 a 59177-999"], bairros: ["Goianinha"] },
  // { name: "Bom Jesus", ceps: ["59270-000 a 59274-999"], bairros: ["Bom Jesus"] },
];
