import type {
  BookingResult,
  BookingType,
  DetailsInput,
  FieldErrors,
  NextSlot,
} from "../types";

export type CoverageState =
  | { status: "idle" }
  | { status: "covered"; query: string; area: string }
  | { status: "outside"; query: string };

export type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "error"; error: string; fieldErrors?: FieldErrors; alternatives?: NextSlot[] };

/**
 * Rascunho da etapa 3, salvo a cada alteração (autorizações incluídas) enquanto a pessoa
 * estiver no fluxo; apagado ao sair de /agendar ou depois do envio.
 */
export type DetailsDraft = DetailsInput;

export type BookingState = {
  /** false até ler o sessionStorage */
  hydrated: boolean;
  type?: BookingType;
  /** Texto digitado em "CEP ou bairro" */
  addressQuery: string;
  coverage: CoverageState;
  date?: string;
  time?: string;
  /** Mês exibido no calendário ("2026-10") */
  month?: string;
  details?: DetailsDraft;
  submit: SubmitState;
  result?: BookingResult;
};

export const initialState: BookingState = {
  hydrated: false,
  addressQuery: "",
  coverage: { status: "idle" },
  submit: { status: "idle" },
};

export type BookingAction =
  | { type: "hydrate"; state: BookingState | null }
  | { type: "setType"; value: BookingType }
  | { type: "setAddressQuery"; value: string }
  | { type: "setCoverage"; value: CoverageState }
  | { type: "setMonth"; value: string }
  | { type: "setDate"; value: string }
  | { type: "setTime"; value: string }
  | { type: "saveDetails"; value: DetailsDraft }
  | { type: "submitStart" }
  | { type: "submitError"; error: string; fieldErrors?: FieldErrors; alternatives?: NextSlot[] }
  | { type: "submitClear" }
  /** Troca de horário sem sair da etapa 3 (dia e hora juntos) */
  | { type: "setSlot"; date: string; time: string }
  | { type: "submitSuccess"; result: BookingResult }
  | { type: "reset" };

export function bookingReducer(state: BookingState, action: BookingAction): BookingState {
  switch (action.type) {
    case "hydrate":
      return { ...(action.state ?? initialState), hydrated: true, submit: { status: "idle" } };
    case "setType":
      if (state.type === action.value) return state;
      // Trocar o tipo muda a agenda: a data e o horário precisam ser escolhidos de novo
      return { ...state, type: action.value, date: undefined, time: undefined };
    case "setAddressQuery":
      // Mudou o texto: a verificação anterior deixa de valer
      return { ...state, addressQuery: action.value, coverage: { status: "idle" } };
    case "setCoverage":
      return { ...state, coverage: action.value };
    case "setMonth":
      return { ...state, month: action.value };
    case "setDate":
      return state.date === action.value ? state : { ...state, date: action.value, time: undefined };
    case "setTime":
      return { ...state, time: action.value };
    case "saveDetails":
      // Depois do envio nenhum dado pessoal volta a ser guardado
      if (state.result) return state;
      return { ...state, details: action.value };
    case "submitStart":
      return { ...state, submit: { status: "submitting" } };
    case "submitError":
      return {
        ...state,
        submit: { status: "error", error: action.error, fieldErrors: action.fieldErrors, alternatives: action.alternatives },
      };
    case "submitClear":
      return { ...state, submit: { status: "idle" } };
    case "setSlot":
      return { ...state, date: action.date, month: action.date.slice(0, 7), time: action.time, submit: { status: "idle" } };
    case "submitSuccess":
      // Dados pessoais do rascunho não ficam guardados depois do envio
      return { ...state, details: undefined, submit: { status: "idle" }, result: action.result };
    case "reset":
      return initialState;
  }
}

/** O pedido de "Na sua casa" só segue com o endereço dentro da área */
export const homeCovered = (state: BookingState) =>
  state.type !== "home" || state.coverage.status === "covered";
