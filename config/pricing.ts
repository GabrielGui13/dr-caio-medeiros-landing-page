/*
 * VALORES DAS CONSULTAS. Edite só aqui: site, agendamento, agenda do Google e tabela de Serviços leem daqui.
 *
 * Visita em casa (o valor sai do dia e da hora escolhidos):
 *   feriado, ou madrugada (0h às 5h59)  → feriadoOuMadrugada
 *   sábado ou domingo                   → fimDeSemana
 *   dia útil a partir de "noite"        → noturna
 *   dia útil à tarde                    → diasUteis
 */
export const pricing = {
  video: 100,
  home: {
    diasUteis: 250,
    noturna: 300,
    fimDeSemana: 350,
    feriadoOuMadrugada: 400,
  },
  /** Faixas de horário ("HH:MM"): noite das 18h à meia-noite, madrugada da meia-noite às 6h */
  hours: {
    noite: "18:00",
    madrugadaTermina: "06:00",
  },
  /**
   * Feriados além dos nacionais (que o site já calcula, incluindo Carnaval, Sexta-feira Santa
   * e Corpus Christi). "MM-DD" repete todo ano; "AAAA-MM-DD" vale só naquele ano.
   */
  holidays: [
    { date: "01-06", name: "Santos Reis (Natal)" },
    { date: "10-03", name: "Mártires de Cunhaú e Uruaçu (RN)" },
    { date: "11-21", name: "Nossa Senhora da Apresentação (Natal)" },
  ] as readonly { date: string; name: string }[],
} as const;

/** 250 → "R$ 250" */
export const formatPrice = (value: number) => `R$ ${value.toLocaleString("pt-BR")}`;
