"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import { routes } from "@/config/navigation";
import { homeCovered } from "../context/reducer";
import type { BookingStep } from "../types";
import { useBooking } from "./useBooking";

const stepRoutes: Record<BookingStep, string> = {
  1: routes.booking,
  2: routes.bookingSchedule,
  3: routes.bookingDetails,
  4: routes.bookingConfirmation,
};

/*
 * Etapa atual: guarda de rota, "pode continuar?", avançar/voltar e foco no título.
 * Guardas (só depois de hidratar): horário sem tipo (ou casa sem área) -> etapa 1;
 * dados sem data e horário -> etapa 2; confirmação sem resultado -> etapa 1.
 * `ready` é false enquanto lê o sessionStorage ou redireciona: não renderize o conteúdo ainda.
 */
export function useBookingStep(step: BookingStep) {
  const router = useRouter();
  const { state, hydrated } = useBooking();

  const redirectTo = React.useMemo(() => {
    if (step === 4) return state.result ? null : routes.booking;
    if (step >= 2 && (!state.type || !homeCovered(state))) return routes.booking;
    if (step === 3 && (!state.date || !state.time)) return routes.bookingSchedule;
    return null;
  }, [step, state]);

  React.useEffect(() => {
    if (hydrated && redirectTo) router.replace(redirectTo);
  }, [hydrated, redirectTo, router]);

  const ready = hydrated && !redirectTo;

  const canContinue =
    step === 1
      ? Boolean(state.type) && homeCovered(state)
      : step === 2
        ? Boolean(state.date && state.time)
        : step === 3;

  const goNext = React.useCallback(() => {
    if (step < 4) router.push(stepRoutes[(step + 1) as BookingStep]);
  }, [router, step]);
  const goBack = React.useCallback(() => {
    if (step > 1) router.push(stepRoutes[(step - 1) as BookingStep]);
  }, [router, step]);

  // Título da etapa: recebe o foco quando a tela aparece (anúncio para leitor de tela)
  const titleRef = React.useRef<HTMLHeadingElement>(null);
  React.useEffect(() => {
    if (ready) titleRef.current?.focus({ preventScroll: true });
  }, [ready]);

  return { step, total: 3 as const, ready, canContinue, goNext, goBack, titleRef, routes: stepRoutes };
}
