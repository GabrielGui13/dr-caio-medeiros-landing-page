"use client";

import * as React from "react";

import { maskCepOrNeighborhood } from "@/lib/masks";
import { checkCoverageAction } from "../actions/checkCoverage";
import { coverageSchema } from "../schemas/coverage";
import { useBooking } from "./useBooking";

/* Verificação de CEP/bairro (Server Action) ligada ao estado do fluxo */
export function useAddressCoverage() {
  const { state, setAddressQuery, setCoverage } = useBooking();
  const [pending, startTransition] = React.useTransition();
  const [error, setError] = React.useState<string>();

  const change = (value: string) => {
    setError(undefined);
    setAddressQuery(maskCepOrNeighborhood(value));
  };

  const verify = () => {
    const local = coverageSchema.safeParse(state.addressQuery);
    if (!local.success) {
      setError(local.error.issues[0].message);
      return;
    }
    setError(undefined);
    startTransition(async () => {
      const response = await checkCoverageAction(state.addressQuery);
      if (!response.ok) {
        setError(response.error);
        return;
      }
      setCoverage(
        response.result.covered
          ? { status: "covered", query: response.query, area: response.result.area }
          : { status: "outside", query: response.query },
      );
    });
  };

  return {
    query: state.addressQuery,
    coverage: state.coverage,
    pending,
    error,
    change,
    verify,
  };
}
