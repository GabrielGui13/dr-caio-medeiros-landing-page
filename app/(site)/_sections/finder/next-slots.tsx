"use client";

import Link from "next/link";
import * as React from "react";

import { Icon } from "@/components/ui/icon";
import { bookingPrefilled, routes } from "@/config/navigation";
import { homeContent } from "@/content/home";
import { addDays } from "@/features/booking/services/slots";
import type { NextSlot } from "@/features/booking/types";
import { formatShortNumeric } from "@/lib/date";

const c = homeContent.finder.slots;

type State =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; today: string; slots: NextSlot[] };

/* "Hoje, 19/10" · "Amanhã, 20/10" · "Qua., 21/10" (o "hoje" vem da agenda, não do navegador) */
function dayLabel(date: string, today: string) {
  const ddmm = `${date.slice(8, 10)}/${date.slice(5, 7)}`;
  if (date === today) return `${c.today}, ${ddmm}`;
  if (date === addDays(today, 1)) return `${c.tomorrow}, ${ddmm}`;
  return formatShortNumeric(date);
}

/* Próximos horários livres: a mesma regra da agenda do agendamento (grade menos ocupados) */
export function NextSlots() {
  const [state, setState] = React.useState<State>({ status: "loading" });

  React.useEffect(() => {
    const controller = new AbortController();
    fetch("/api/availability?next=3", { signal: controller.signal, cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: { today: string; slots: NextSlot[] }) => setState({ status: "ready", ...data }))
      .catch((e) => {
        if (!controller.signal.aborted) {
          console.error("próximos horários", e);
          setState({ status: "error" });
        }
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="flex flex-col items-start gap-4">
      <h3 className="text-headline-lg-mobile text-primary lg:text-headline-lg">{c.title}</h3>
      <p className="text-body-md text-on-surface">{c.text}</p>

      <div aria-live="polite" aria-busy={state.status === "loading"} className="w-full">
        {state.status === "loading" ? (
          <>
            <p className="sr-only">{c.loading}</p>
            <ul role="list" className="flex flex-col gap-3" aria-hidden>
              {[0, 1, 2].map((i) => (
                <li key={i} className="h-[76px] animate-pulse rounded bg-surface-container-lowest/70 motion-reduce:animate-none" />
              ))}
            </ul>
          </>
        ) : state.status === "error" || state.slots.length === 0 ? (
          <p className="flex items-start gap-3 rounded bg-surface-container-lowest p-4 text-body-md text-on-surface">
            <Icon name="info" aria-hidden className="mt-0.5 shrink-0 text-primary" />
            {state.status === "error" ? c.error : c.empty}
          </p>
        ) : (
          <ul role="list" className="flex flex-col gap-3">
            {state.slots.map((s) => (
              <li key={`${s.type}-${s.date}-${s.time}`}>
                <Link
                  href={bookingPrefilled({ type: s.type, date: s.date, time: s.time })}
                  className="flex min-h-[76px] items-center gap-4 rounded bg-surface-container-lowest px-5 py-3 transition-colors hover:bg-surface-container-low lg:px-6"
                >
                  <span className="text-[1.5rem] leading-none font-bold text-primary tabular-nums">{s.time}</span>
                  <span className="flex flex-1 flex-col">
                    <span className="text-label-lg text-on-surface">{dayLabel(s.date, state.today)}</span>
                    <span className="text-body-sm text-on-surface-variant">{c.type[s.type]}</span>
                  </span>
                  <Icon name="arrow-right" aria-hidden className="shrink-0 text-primary" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Link
        href={routes.booking}
        className="inline-flex min-h-14 items-center gap-2 rounded text-label-lg text-primary underline underline-offset-4 hover:no-underline"
      >
        {c.all}
        <Icon name="arrow-right" aria-hidden />
      </Link>
    </div>
  );
}
