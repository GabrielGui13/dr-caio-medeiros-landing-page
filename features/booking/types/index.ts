/* Tipos do domínio do agendamento. Datas em ISO ("2026-10-21"), meses ("2026-10") e horas ("09:00"). */

/** "clinic" só existe com features.clinic ligado */
export type BookingType = "home" | "video" | "clinic";

/** Madrugada (0h–5h), manhã, tarde (12h–17h) e noite (18h–23h) */
export type Period = "dawn" | "morning" | "afternoon" | "night";

export type DayStatus = "past" | "full" | "available";

export type DayAvailability = {
  /** "2026-10-21" */
  date: string;
  status: DayStatus;
};

export type MonthAvailability = {
  /** "2026-10" */
  month: string;
  /** "Hoje" para o serviço (o navegador nunca usa new Date() para isso) */
  today: string;
  days: DayAvailability[];
  /** Existe mês anterior com dias futuros? ("Anterior" fica desativado no mês atual) */
  hasPrevious: boolean;
  hasNext: boolean;
};

export type Slot = {
  /** "09:00" */
  time: string;
  period: Period;
  available: boolean;
};

export type SlotsResult = {
  date: string;
  slots: Slot[];
};

/** Próximo horário livre de um tipo (Início: "Próximos horários livres") */
export type NextSlot = { type: BookingType; date: string; time: string };

export type CoverageResult =
  | { covered: true; area: string }
  | { covered: false };

export type CoverageErrorCode = "invalid";

export type CoverageResponse =
  | { ok: true; result: CoverageResult; /** Texto normalizado (CEP com máscara ou bairro) */ query: string }
  | { ok: false; error: string };

export type Who = "self" | "other";
export type NotifyTo = "requester" | "patient" | "both";

/** Dados da etapa 3 (o mesmo formato do formulário e da validação no servidor) */
export type DetailsInput = {
  who: Who;
  /** Paciente */
  patientName: string;
  birthDate: string;
  /** Celular de quem é atendido (em "eu mesmo(a)"; no familiar, só se receber as mensagens) */
  patientPhone: string;
  email: string;
  address: string;
  reason: string;
  /** Quem agenda, quando é um familiar */
  requesterName: string;
  relationship: string;
  requesterPhone: string;
  notifyTo: NotifyTo;
  consentHealth: boolean;
  consentPrivacy: boolean;
  consentReminder: boolean;
};

export type BookingInput = {
  type: BookingType;
  /** CEP ou bairro verificado na etapa 1 (só "home") */
  cep: string;
  neighborhood: string;
  date: string;
  time: string;
  details: DetailsInput;
};

export type BookingStatus = "pending_confirmation" | "confirmed";

export type BookingResult = {
  status: BookingStatus;
  id: string;
  /** Link do Google Meet (só no vídeo) */
  meetLink?: string;
  /** Resumo para a tela de confirmação */
  summary: {
    type: BookingType;
    date: string;
    time: string;
    address: string;
    neighborhood: string;
    patientName: string;
    requesterName?: string;
    relationship?: string;
  };
  /** ISO de quando o pedido foi enviado */
  createdAt: string;
};

export type FieldErrors = Partial<Record<keyof DetailsInput, string>>;

export type CreateBookingResponse =
  | { ok: true; result: BookingResult }
  | {
      ok: false;
      error: string;
      fieldErrors?: FieldErrors;
      /** Horário ocupado: próximos livres do mesmo tipo, para trocar sem sair da etapa */
      alternatives?: NextSlot[];
    };

export type BookingStep = 1 | 2 | 3 | 4;
