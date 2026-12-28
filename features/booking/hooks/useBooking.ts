"use client";

import * as React from "react";

import { BookingContext } from "../context/BookingProvider";
import type { CoverageState, DetailsDraft } from "../context/reducer";
import type { BookingResult, BookingType, FieldErrors } from "../types";

/* Estado do fluxo + ações tipadas (nenhuma renderiza nada) */
export function useBooking() {
  const ctx = React.useContext(BookingContext);
  if (!ctx) throw new Error("useBooking precisa estar dentro de <BookingProvider>.");
  const { state, dispatch, hydrated } = ctx;

  const actions = React.useMemo(
    () => ({
      setType: (value: BookingType) => dispatch({ type: "setType", value }),
      setAddressQuery: (value: string) => dispatch({ type: "setAddressQuery", value }),
      setCoverage: (value: CoverageState) => dispatch({ type: "setCoverage", value }),
      setMonth: (value: string) => dispatch({ type: "setMonth", value }),
      setDate: (value: string) => dispatch({ type: "setDate", value }),
      setTime: (value: string) => dispatch({ type: "setTime", value }),
      saveDetails: (value: DetailsDraft) => dispatch({ type: "saveDetails", value }),
      submitStart: () => dispatch({ type: "submitStart" }),
      submitError: (error: string, fieldErrors?: FieldErrors) =>
        dispatch({ type: "submitError", error, fieldErrors }),
      submitSuccess: (result: BookingResult) => dispatch({ type: "submitSuccess", result }),
      reset: () => dispatch({ type: "reset" }),
    }),
    [dispatch],
  );

  return { state, hydrated, ...actions, actions };
}

export type UseBooking = ReturnType<typeof useBooking>;
