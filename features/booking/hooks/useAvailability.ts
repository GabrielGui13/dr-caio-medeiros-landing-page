"use client";

import * as React from "react";

import type { BookingType, MonthAvailability, SlotsResult } from "../types";

type Entry<T> = { key: string; data?: T; error?: true };

/*
 * Busca com cache curto em memória: dias por mês e horários por dia/tipo.
 * A agenda muda (outras pessoas marcam), então um resultado vale só 30 segundos:
 * voltar a um dia já visto busca de novo e evita escolher um horário que já foi ocupado.
 */
const CACHE_MS = 30_000;
const cache = new Map<string, { at: number; data: unknown }>();

async function load<T>(url: string, signal: AbortSignal): Promise<T> {
  const hit = cache.get(url);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.data as T;
  const response = await fetch(url, { signal, cache: "no-store" });
  if (!response.ok) throw new Error(String(response.status));
  const data = (await response.json()) as T;
  cache.set(url, { at: Date.now(), data });
  return data;
}

function useResource<T>(url: string | null, retryToken: number) {
  const [entry, setEntry] = React.useState<Entry<T> | null>(null);
  const key = url ? `${url}#${retryToken}` : null;

  React.useEffect(() => {
    if (!url || !key) return;
    const controller = new AbortController();
    if (retryToken > 0) cache.delete(url);
    load<T>(url, controller.signal)
      .then((data) => setEntry({ key, data }))
      .catch(() => {
        if (!controller.signal.aborted) setEntry({ key, error: true });
      });
    return () => controller.abort();
  }, [url, key, retryToken]);

  // Resultado de outra requisição = ainda carregando a atual
  const current = entry && entry.key === key ? entry : null;
  return {
    data: current?.data,
    error: Boolean(current?.error),
    loading: Boolean(url) && !current,
  };
}

/*
 * Disponibilidade vinda do Route Handler /api/availability (nunca chama o serviço direto):
 * - `month` ("2026-10"): dias do mês e o "hoje" do serviço
 * - `date` + `type`: horários do dia
 */
export function useAvailability({
  month,
  date,
  type,
}: {
  month: string | null;
  date?: string | null;
  type?: BookingType;
}) {
  const [retryDays, setRetryDays] = React.useState(0);
  const [retrySlots, setRetrySlots] = React.useState(0);

  const days = useResource<MonthAvailability>(
    month ? `/api/availability?month=${month}${type ? `&type=${type}` : ""}` : null,
    retryDays,
  );
  const slots = useResource<SlotsResult>(
    date && type ? `/api/availability?date=${date}&type=${type}` : null,
    retrySlots,
  );

  return {
    month: days.data,
    monthLoading: days.loading,
    monthError: days.error,
    retryMonth: () => setRetryDays((n) => n + 1),
    slots: slots.data?.slots,
    slotsLoading: slots.loading,
    slotsError: slots.error,
    retrySlots: () => setRetrySlots((n) => n + 1),
  };
}
