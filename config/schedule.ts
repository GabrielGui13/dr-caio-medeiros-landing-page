import type { BookingType } from "@/features/booking/types";

/*
 * Grade de atendimento: em que dias e a que horas a agenda oferece consulta pelo site.
 * Vale no modo de teste e com o Google Agenda.
 *
 * Um horário aparece livre quando está na grade abaixo E a agenda do Google não tem nada
 * marcado entre (início − folga) e (início + duração + folga). Qualquer evento na agenda
 * do médico (pessoal ou de trabalho) bloqueia o horário: basta marcar no Google Agenda.
 *
 * Feriados seguem a grade do dia da semana (o valor da visita em casa muda: ver config/pricing.ts).
 */

export type ScheduleBlock = {
  /** Dias da semana: 0 = domingo, 1 = segunda … 6 = sábado */
  weekdays: readonly number[];
  /** Horários de início ("HH:MM"); antes das 12:00 aparecem como "Manhã", depois como "Tarde" */
  times: readonly string[];
};

export type ScheduleRule = {
  /** Blocos de atendimento (um dia pode estar em mais de um bloco) */
  blocks: readonly ScheduleBlock[];
  /** Duração da consulta, em minutos */
  durationMinutes: number;
  /** Folga antes e depois (ex.: deslocamento da visita em casa), em minutos */
  bufferMinutes: number;
};

/** Dias úteis: só à tarde, a partir das 13h */
const weekdayAfternoons: ScheduleBlock = {
  weekdays: [1, 2, 3, 4, 5],
  times: ["13:00", "14:00", "15:00", "16:00", "17:00"],
};

export const schedule = {
  /** Fuso da agenda (horário de Brasília) */
  timeZone: "America/Sao_Paulo",
  /** Antecedência mínima para agendar, em horas (horários mais próximos ficam ocupados) */
  minNoticeHours: 12,
  /** Quantos meses à frente o calendário mostra, contando o atual */
  monthsAhead: 3,
  rules: {
    home: {
      blocks: [
        weekdayAfternoons,
        // Fins de semana (valor de fim de semana). CONFIRMAR os horários com o Dr. Caio.
        { weekdays: [0, 6], times: ["13:00", "14:00", "15:00", "16:00", "17:00"] },
      ],
      durationMinutes: 60,
      bufferMinutes: 30,
    },
    video: {
      blocks: [weekdayAfternoons],
      durationMinutes: 40,
      bufferMinutes: 10,
    },
    clinic: {
      blocks: [weekdayAfternoons],
      durationMinutes: 50,
      bufferMinutes: 10,
    },
  } satisfies Record<BookingType, ScheduleRule>,
} as const;
