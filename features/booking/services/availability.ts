import type { BookingType, MonthAvailability, NextSlot, SlotsResult } from "../types";

/** Contrato da agenda: o mock e o Google Calendar implementam a mesma interface */
export interface AvailabilityProvider {
  /** Data de hoje segundo o serviço ('2026-10-18'): o navegador nunca usa new Date() para isso */
  getToday(): Promise<string>;
  /**
   * Dias do mês ("2026-10") com o estado de cada um e o "hoje" do serviço.
   * `type` importa na agenda real: duração e deslocamento mudam quais dias têm vaga.
   */
  getAvailableDays(month: string, type?: BookingType): Promise<MonthAvailability>;
  /** Horários do dia ("2026-10-21") para o tipo de atendimento */
  getSlots(date: string, type: BookingType): Promise<SlotsResult>;
  /** Próximos horários livres dos tipos pedidos (no máximo `limit`), em ordem cronológica */
  getNextSlots(types: readonly BookingType[], limit: number): Promise<NextSlot[]>;
}
