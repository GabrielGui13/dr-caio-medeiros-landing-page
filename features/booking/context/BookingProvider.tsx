"use client";

import * as React from "react";

import {
  bookingReducer,
  initialState,
  type BookingAction,
  type BookingState,
} from "./reducer";

const STORAGE_KEY = "booking:v1";

type BookingContextValue = {
  state: BookingState;
  dispatch: React.Dispatch<BookingAction>;
  /** false até ler o sessionStorage (evita erro de hidratação; guardas esperam isto) */
  hydrated: boolean;
};

export const BookingContext = React.createContext<BookingContextValue | null>(null);

function readStorage(): BookingState | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as BookingState;
    // Nunca restaura um envio em andamento
    return { ...initialState, ...parsed };
  } catch {
    return null;
  }
}

/* Ao sair de /agendar o rascunho é apagado; a espera curta ignora a remontagem do modo de desenvolvimento */
let clearTimer: ReturnType<typeof setTimeout> | undefined;

/*
 * Estado do fluxo de agendamento, guardado no sessionStorage: volta igual ao recarregar a página
 * ou ir e voltar entre as etapas, e é apagado quando a pessoa sai do agendamento.
 */
export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = React.useReducer(bookingReducer, initialState);
  const { hydrated } = state;

  React.useEffect(() => {
    clearTimer = clearTimeout(clearTimer) as undefined;
    dispatch({ type: "hydrate", state: readStorage() });
    return () => {
      clearTimer = setTimeout(() => {
        try {
          window.sessionStorage.removeItem(STORAGE_KEY);
        } catch {
          // sem armazenamento: nada a apagar
        }
      }, 0);
    };
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Armazenamento bloqueado: o fluxo continua só em memória
    }
  }, [state, hydrated]);

  const value = React.useMemo(() => ({ state, dispatch, hydrated }), [state, hydrated]);
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}
