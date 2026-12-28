import type { BookingType } from "@/features/booking/types";

/*
 * Grade de atendimento usada com a agenda real (BOOKING_PROVIDER=google).
 * VALORES PROVISÓRIOS: confirmar com o Dr. Caio dias, horários, duração e deslocamento.
 *
 * Um horário aparece livre quando está na grade abaixo E a agenda do Google não tem nada
 * marcado entre (início − intervalo) e (início + duração + intervalo). Qualquer evento na
 * agenda do médico (pessoal ou de trabalho) bloqueia o horário: basta marcar no Google Agenda.
 */

export type ScheduleRule = {
  /** Dias da semana com atendimento: 0 = domingo, 1 = segunda … 6 = sábado */
  weekdays: readonly number[];
  /** Horários de início da manhã e da tarde ("HH:MM") */
  morning: readonly string[];
  afternoon: readonly string[];
  /** Duração da consulta, em minutos */
  durationMinutes: number;
  /** Folga antes e depois (ex.: deslocamento da visita em casa), em minutos */
  bufferMinutes: number;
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
      weekdays: [1, 2, 3, 4, 5],
      morning: ["08:00", "09:00", "10:00", "11:00"],
      afternoon: ["14:00", "15:00", "16:00", "17:00"],
      durationMinutes: 60,
      bufferMinutes: 30,
    },
    video: {
      weekdays: [1, 2, 3, 4, 5],
      morning: ["08:00", "09:00", "10:00", "11:00"],
      afternoon: ["14:00", "15:00", "16:00", "17:00"],
      durationMinutes: 40,
      bufferMinutes: 10,
    },
    clinic: {
      weekdays: [1, 2, 3, 4, 5],
      morning: ["08:00", "09:00", "10:00", "11:00"],
      afternoon: ["14:00", "15:00", "16:00", "17:00"],
      durationMinutes: 50,
      bufferMinutes: 10,
    },
  } satisfies Record<BookingType, ScheduleRule>,
} as const;
