"use client";

import * as React from "react";

import type { BookingType, MonthAvailability, SlotsResult } from "../types";

type Entry<T> = { key: string; data?: T; error?: true };

/* Busca simples com cache em memória: dias por mês e horários por dia/tipo */
const cache = new Map<string, unknown>();

async function load<T>(url: string, signal: AbortSignal): Promise<T> {
  if (cache.has(url)) return cache.get(url) as T;
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(String(response.status));
  const data = (await response.json()) as T;
  cache.set(url, data);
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
