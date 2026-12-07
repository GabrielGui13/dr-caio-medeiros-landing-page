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
    return { ...initialState, ...parsed, submit: { status: "idle" } };
  } catch {
    return null;
  }
}

/* Estado do fluxo de agendamento, guardado no sessionStorage (some ao fechar a aba) */
export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = React.useReducer(bookingReducer, initialState);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    const saved = readStorage();
    if (saved) dispatch({ type: "hydrate", state: saved });
    setHydrated(true);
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
