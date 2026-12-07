import type { BookingType, MonthAvailability, SlotsResult } from "../types";

/** Contrato da agenda: o mock e o Google Calendar implementam a mesma interface */
export interface AvailabilityProvider {
  /** Dias do mês ("2026-10") com o estado de cada um e o "hoje" do serviço */
  getAvailableDays(month: string): Promise<MonthAvailability>;
  /** Horários do dia ("2026-10-21") para o tipo de atendimento */
  getSlots(date: string, type: BookingType): Promise<SlotsResult>;
}
