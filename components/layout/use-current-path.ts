"use client";

import { usePathname } from "next/navigation";

import { isBookingPath } from "@/config/navigation";

/* Caminho atual (ou o forçado por `currentPath`, usado no showcase) e se é o fluxo de agendamento */
export function useCurrentPath(currentPath?: string, forceBooking?: boolean) {
  const pathname = usePathname();
  const path = currentPath ?? pathname ?? "";
  return { path, booking: forceBooking || isBookingPath(path) };
}
