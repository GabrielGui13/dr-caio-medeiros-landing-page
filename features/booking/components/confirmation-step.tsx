"use client";

import Link from "next/link";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { CopyText, ResponsiveText, type Copy } from "@/components/ui/responsive-text";
import { bookingContent as c, bookingTypeIcons } from "@/content/booking";
import { routes } from "@/config/navigation";
import {
  addMinutes,
  formatClock,
  formatFullDateWithYear,
  formatShortNumeric,
  formatShortNumericWithYear,
} from "@/lib/date";
import { schedule } from "@/config/schedule";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { buildIcs } from "../ics";
import { bookingPrice } from "../pricing";
import { useBooking } from "../hooks/useBooking";
import { useBookingStep } from "../hooks/useBookingStep";
import type { BookingResult } from "../types";
import { BookingFrame } from "./booking-frame";
import { WhatsAppHelp } from "./whatsapp-help";

/* `only`: linhas que o Figma mostra só no desktop (separadas) ou só no celular (agrupadas) */
type Row = { icon: IconName; term: string; value: Copy; href?: string; only?: "desktop" | "mobile" };

function rowsFor(result: BookingResult): Row[] {
  const { summary: s } = result;
  const r = c.confirmation.rows;
  const v = c.confirmation.values;
  const rows: Row[] = [
    { icon: bookingTypeIcons[s.type], term: r.type, value: v.type[s.type] },
    { icon: "calendar", term: r.date, value: formatFullDateWithYear(s.date), only: "desktop" },
    {
      icon: "clock",
      term: r.time,
      value: s.type === "home" ? v.homeTime(s.time, addMinutes(s.time, 15)) : s.time,
      only: "desktop",
    },
    {
      icon: "calendar",
      term: r.dateTime,
      value: `${formatShortNumericWithYear(s.date)} · ${s.time}`,
      only: "mobile",
    },
  ];
  if (s.type === "home") {
    rows.push({
      icon: "map-pin",
      term: r.address,
      value: s.neighborhood ? `${s.address}, ${s.neighborhood}` : s.address,
    });
  }
  if (s.type === "video") {
    rows.push(
      result.meetLink
        ? { icon: "video", term: r.link, value: result.meetLink.replace(/^https:\/\//, ""), href: result.meetLink }
        : { icon: "chat", term: r.link, value: v.link },
    );
  }
  if (s.type === "clinic") rows.push({ icon: "map-pin", term: r.place, value: v.place });
  rows.push({
    icon: "user",
    term: r.patient,
    value:
      s.requesterName && s.relationship
        ? {
            desktop: v.patientBy(s.patientName, s.requesterName, s.relationship),
            mobile: s.patientName,
          }
        : s.patientName,
  });
  const price = bookingPrice(s.type, s.date, s.time).text;
  rows.push({ icon: "card", term: r.price, value: v.price[s.type](price), only: "desktop" });
  rows.push({ icon: "card", term: r.payment, value: v.payment[s.type], only: "desktop" });
  rows.push({ icon: "card", term: r.pricePayment, value: v.pricePayment[s.type](price), only: "mobile" });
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
      : result.meetLink
        ? c.confirmation.confirmed.descriptionVideo
        : c.confirmation.confirmed.descriptionVideoNoLink;
  const tl = c.confirmation.pending.timeline;

  const addToCalendar = () => {
    const ics = buildIcs({
      id: result.id,
      title: c.confirmation.calendarTitle,
      date: summary.date,
      time: summary.time,
      minutes: schedule.rules[summary.type].durationMinutes,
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
      <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
        <span
          aria-hidden
          className={cn(
            "flex size-18 shrink-0 items-center justify-center rounded md:size-22 [&_svg]:size-9 md:[&_svg]:size-11",
            pending ? "bg-surface-container text-primary" : "bg-secondary text-on-secondary",
          )}
        >
          <Icon name={pending ? "hourglass" : "check"} />
        </span>
        <h1 ref={titleRef} tabIndex={-1} className="text-display-mobile text-primary outline-none md:text-display">
          {copy.title}
        </h1>
      </div>

      <p className="text-body-md text-on-surface md:text-body-lg">
        {typeof description === "string" ? description : <ResponsiveText {...description} />}
      </p>

      {pending ? (
        <ol aria-label={tl.label} className="flex flex-col gap-3 md:grid md:grid-cols-3 md:gap-4">
          {[
            {
              icon: "check" as const,
              inlineIcon: "check-circle" as const,
              badge: "bg-secondary text-on-secondary",
              bar: "md:border-secondary",
              title: tl.sent.title,
              note: tl.sent.note(formatClock(result.createdAt)),
              current: false,
            },
            {
              icon: "hourglass" as const,
              inlineIcon: "hourglass" as const,
              badge: "bg-primary text-on-primary",
              bar: "md:border-primary",
              title: tl.review.title,
              note: tl.review.note,
              current: true,
            },
            {
              icon: "home" as const,
              inlineIcon: "home" as const,
              badge: "bg-surface-container-high text-on-surface-variant",
              bar: "md:border-surface-container-high",
              title: tl.visit.title,
              note: tl.visit.note(formatShortNumeric(summary.date), summary.time),
              current: false,
            },
          ].map((step) => (
            <li
              key={step.title}
              aria-current={step.current ? "step" : undefined}
              className={cn("flex items-center gap-3 md:flex-col md:items-start md:gap-1 md:border-t-8 md:pt-3", step.bar)}
            >
              <span
                aria-hidden
                className={cn("flex size-10 shrink-0 items-center justify-center rounded md:hidden [&_svg]:size-5", step.badge)}
              >
                <Icon name={step.icon} />
              </span>
              <span className="flex min-w-0 flex-col gap-0.5 md:gap-1">
                <span
                  className={cn(
                    "flex items-center gap-2 text-label-lg",
                    step.badge.includes("surface-container-high") ? "text-on-surface-variant" : "text-on-surface md:text-primary",
                  )}
                >
                  <Icon
                    name={step.inlineIcon}
                    className={cn("hidden shrink-0 md:block", step.icon === "check" && "text-secondary")}
                  />
                  {step.title}
                </span>
                <span className="text-body-sm text-on-surface-variant">{step.note}</span>
              </span>
            </li>
          ))}
        </ol>
      ) : null}

      <dl className="border-t-2 border-primary">
        {rowsFor(result).map((row) => (
          <div
            key={row.term}
            className={cn(
              "grid grid-cols-[auto_1fr] items-baseline gap-x-3 gap-y-0.5 border-b border-border py-3 md:grid-cols-[auto_160px_1fr] md:gap-x-6 md:gap-y-1 md:py-4",
              row.only === "desktop" && "hidden md:grid",
              row.only === "mobile" && "md:hidden",
            )}
          >
            <Icon
              name={row.icon}
              aria-hidden
              className="size-6 shrink-0 self-start text-secondary max-md:row-span-2 md:self-center"
            />
            <dt className="text-body-sm text-on-surface-variant md:text-body-md">{row.term}</dt>
            <dd className="text-label-lg text-on-surface">
              {row.href ? (
                <a href={row.href} target="_blank" rel="noopener noreferrer" className="break-all underline">
                  <CopyText>{row.value}</CopyText>
                  <span className="sr-only"> {c.confirmation.values.linkOpens}</span>
                </a>
              ) : (
                <CopyText>{row.value}</CopyText>
              )}
            </dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="prepare-title" className="flex flex-col gap-4">
        <h2 id="prepare-title" className="text-headline-md-mobile text-primary md:border-b md:border-border md:pb-2 md:text-headline-md">
          {c.confirmation.prepare.title}
        </h2>
        <ul className="flex flex-col gap-4">
          {c.confirmation.prepare[summary.type].map((item) => (
            <li key={typeof item.text === "string" ? item.text : item.text.desktop} className="flex items-center gap-3 text-body-md text-on-surface md:gap-4">
              <span
                aria-hidden
                className="flex size-11 shrink-0 items-center justify-center rounded bg-surface-container text-primary md:size-12"
              >
                <Icon name={item.icon} />
              </span>
              <CopyText>{item.text}</CopyText>
            </li>
          ))}
        </ul>
      </section>

      {pending ? (
        <p className="hidden items-start gap-3 rounded bg-surface-container p-5 text-body-md text-on-surface md:flex">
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
          <Button asChild variant="whatsapp" className="max-md:hidden">
            <a href={whatsappLink(c.confirmation.whatsappMessage)} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" />
              {c.confirmation.actions.whatsapp}
              <span className="sr-only"> (abre o WhatsApp em outra aba)</span>
            </a>
          </Button>
        ) : null}
      </div>

      {/* No celular o Figma troca o botão do WhatsApp pela caixa verde de ajuda */}
      <WhatsAppHelp
        className="md:hidden"
        question={pending ? c.aside.help.questionAfter : c.aside.help.questionConfirmed}
        link={c.aside.help.link}
        message={c.aside.help.messageAfter}
      />
    </BookingFrame>
  );
}
