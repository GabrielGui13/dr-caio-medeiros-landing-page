import type { BookingInput, BookingResult, CoverageResult } from "../types";

/** Contrato de criação do pedido/consulta */
export interface BookingProvider {
  /** Em casa: "pending_confirmation". Vídeo/consultório: "confirmed" (vídeo com `meetLink`) */
  createBooking(input: BookingInput): Promise<BookingResult>;
}

/** Contrato da verificação de área atendida (CEP ou bairro) */
export interface CoverageProvider {
  checkCoverage(query: string): Promise<CoverageResult>;
}
