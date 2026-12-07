"use client";

import Link from "next/link";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { bookingContent as c, bookingTypeIcons } from "@/content/booking";
import { routes } from "@/config/navigation";
import { addMinutes, formatClock, formatFullDateWithYear, formatShortNumeric } from "@/lib/date";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { buildIcs } from "../ics";
import { useBooking } from "../hooks/useBooking";
import { useBookingStep } from "../hooks/useBookingStep";
import type { BookingResult } from "../types";
import { BookingFrame } from "./booking-frame";

type Row = { icon: IconName; term: string; value: string };

function rowsFor(result: BookingResult): Row[] {
  const { summary: s } = result;
  const r = c.confirmation.rows;
  const v = c.confirmation.values;
  const rows: Row[] = [
    { icon: bookingTypeIcons[s.type], term: r.type, value: v.type[s.type] },
    { icon: "calendar", term: r.date, value: formatFullDateWithYear(s.date) },
    {
      icon: "clock",
      term: r.time,
      value: s.type === "home" ? v.homeTime(s.time, addMinutes(s.time, 15)) : s.time,
    },
  ];
  if (s.type === "home") {
    rows.push({
      icon: "map-pin",
      term: r.address,
      value: s.neighborhood ? `${s.address} — ${s.neighborhood}` : s.address,
    });
  }
  if (s.type === "video") rows.push({ icon: "chat", term: r.link, value: v.link });
  if (s.type === "clinic") rows.push({ icon: "map-pin", term: r.place, value: v.place });
  rows.push({
    icon: "user",
    term: r.patient,
    value:
      s.requesterName && s.relationship
        ? v.patientBy(s.patientName, s.requesterName, s.relationship)
        : s.patientName,
  });
  rows.push({ icon: "card", term: r.price, value: v.price[s.type] });
  rows.push({ icon: "card", term: r.payment, value: v.payment[s.type] });
  return rows;
}

/* Tela final: "Pedido recebido!" (em casa) ou "Consulta agendada!" (vídeo/consultório) */
export function ConfirmationStep() {
  const { state } = useBooking();
  const { ready, titleRef } = useBookingStep(4);
  const result = state.result;

  if (!ready || !result) {
    return (
      <BookingFrame step={4} confirmation="pending">
        <div role="status" aria-busy className="h-72 rounded bg-surface-container-high motion-safe:animate-pulse">
          <span className="sr-only">{c.loading}</span>
        </div>
      </BookingFrame>
    );
  }

  const pending = result.status === "pending_confirmation";
  const { summary } = result;
  const copy = pending ? c.confirmation.pending : c.confirmation.confirmed;
  const description = pending
    ? c.confirmation.pending.description
    : summary.type === "clinic"
      ? c.confirmation.confirmed.descriptionClinic
      : c.confirmation.confirmed.descriptionVideo;
  const tl = c.confirmation.pending.timeline;

  const addToCalendar = () => {
    const ics = buildIcs({
      id: result.id,
      title: c.confirmation.calendarTitle,
      date: summary.date,
      time: summary.time,
      minutes: 30,
      description: result.meetLink ? `Link da chamada: ${result.meetLink}` : undefined,
    });
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "consulta.ics";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <BookingFrame step={4} confirmation={pending ? "pending" : "confirmed"}>
      <div className="flex items-center gap-4 md:gap-6">
        <span
          aria-hidden
          className={cn(
            "flex size-14 shrink-0 items-center justify-center rounded md:size-22 [&_svg]:size-8 md:[&_svg]:size-11",
            pending ? "bg-surface-container text-primary" : "bg-secondary text-on-secondary",
          )}
        >
          <Icon name={pending ? "hourglass" : "check"} />
        </span>
        <h1 ref={titleRef} tabIndex={-1} className="text-headline-lg-mobile text-primary outline-none md:text-display">
          {copy.title}
        </h1>
      </div>

      <p className="text-body-lg text-on-surface">{description}</p>

      {pending ? (
        <ol aria-label={tl.label} className="grid gap-4 md:grid-cols-3">
          <li className="flex flex-col gap-1 border-t-8 border-secondary pt-3">
            <span className="flex items-center gap-2 text-label-lg text-primary">
              <Icon name="check-circle" className="shrink-0 text-secondary" />
              {tl.sent.title}
            </span>
            <span className="text-body-sm text-on-surface-variant">
              {tl.sent.note(formatClock(result.createdAt))}
            </span>
          </li>
          <li aria-current="step" className="flex flex-col gap-1 border-t-8 border-primary pt-3">
            <span className="flex items-center gap-2 text-label-lg text-primary">
              <Icon name="hourglass" className="shrink-0" />
              {tl.review.title}
            </span>
            <span className="text-body-sm text-on-surface-variant">{tl.review.note}</span>
          </li>
          <li className="flex flex-col gap-1 border-t-8 border-surface-container-high pt-3">
            <span className="flex items-center gap-2 text-label-lg text-on-surface-variant">
              <Icon name="home" className="shrink-0" />
              {tl.visit.title}
            </span>
            <span className="text-body-sm text-on-surface-variant">
              {tl.visit.note(formatShortNumeric(summary.date), summary.time)}
            </span>
          </li>
        </ol>
      ) : null}

      <dl className="border-t-2 border-primary">
        {rowsFor(result).map((row) => (
          <div
            key={row.term}
            className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-1 border-b border-border py-4 md:grid-cols-[auto_160px_1fr] md:gap-x-6"
          >
            <Icon name={row.icon} aria-hidden className="size-6 shrink-0 self-center text-secondary" />
            <dt className="text-body-md text-on-surface-variant">{row.term}</dt>
            <dd className="col-span-2 text-label-lg text-on-surface md:col-span-1">{row.value}</dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="prepare-title" className="flex flex-col gap-4">
        <h2 id="prepare-title" className="border-b border-border pb-2 text-headline-md-mobile text-primary md:text-headline-md">
          {c.confirmation.prepare.title}
        </h2>
        <ul className="flex flex-col gap-4">
          {c.confirmation.prepare[summary.type].map((item) => (
            <li key={item.text} className="flex items-center gap-4 text-body-md text-on-surface">
              <span
                aria-hidden
                className="flex size-12 shrink-0 items-center justify-center rounded bg-surface-container text-primary"
              >
                <Icon name={item.icon} />
              </span>
              {item.text}
            </li>
          ))}
        </ul>
      </section>

      {pending ? (
        <p className="flex items-start gap-3 rounded bg-surface-container p-5 text-body-md text-on-surface">
          <Icon name="info" className="mt-0.5 shrink-0" />
          {c.confirmation.pending.notice}
        </p>
      ) : null}

      <div className="flex flex-col gap-4 md:flex-row md:flex-wrap">
        {!pending ? (
          <Button type="button" variant="secondary" icon={<Icon name="calendar" />} onClick={addToCalendar}>
            {c.confirmation.actions.calendar}
          </Button>
        ) : null}
        <Button asChild icon={undefined}>
          <Link href={routes.home}>
            <Icon name="home" />
            {c.confirmation.actions.home}
          </Link>
        </Button>
        {pending ? (
          <Button asChild variant="whatsapp">
            <a href={whatsappLink(c.confirmation.whatsappMessage)} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" />
              {c.confirmation.actions.whatsapp}
              <span className="sr-only"> (abre o WhatsApp em outra aba)</span>
            </a>
          </Button>
        ) : null}
      </div>
    </BookingFrame>
  );
}
