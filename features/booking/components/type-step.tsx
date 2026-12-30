"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { RadioCard, RadioCardGroup } from "@/components/ui/radio-card";
import { TextField } from "@/components/ui/text-field";
import { useRouter } from "next/navigation";

import { bookingParams, bookingTypeFromSlug, bookingTypeParam, routes } from "@/config/navigation";
import { maskCep } from "@/lib/masks";
import { checkCoverageAction } from "../actions/checkCoverage";
import { bookingContent as c, bookingTypeIcons, bookingTypes } from "@/content/booking";
import { useAddressCoverage } from "../hooks/useAddressCoverage";
import { useBooking } from "../hooks/useBooking";
import { useBookingStep } from "../hooks/useBookingStep";
import { BookingFrame, StepActions, StepProgress } from "./booking-frame";
import { ResponsiveText } from "@/components/ui/responsive-text";
import { WhatsAppHelp } from "./whatsapp-help";

/* Etapa 1: tipo de atendimento (e, em casa, verificação do endereço) */
export function TypeStep() {
  const { state, setType, setMonth, setDate, setTime, setAddressQuery, setCoverage } = useBooking();
  const { ready, canContinue, goNext, titleRef } = useBookingStep(1);
  const cover = useAddressCoverage();
  const home = state.type === "home";
  const router = useRouter();

  // Links de Serviços e da Início chegam com ?tipo= (e, da Início, &data=&hora=&cep=): preenche
  // uma vez e limpa a URL, para o "Voltar" da etapa 2 não sobrescrever uma troca feita aqui.
  // O horário é conferido de novo no servidor ao confirmar.
  const preselected = React.useRef(false);
  React.useEffect(() => {
    if (!ready || preselected.current) return;
    preselected.current = true;
    const params = new URLSearchParams(window.location.search);
    const param = params.get(bookingTypeParam);
    if (param === null) return;
    const type = bookingTypeFromSlug(param);
    router.replace(routes.booking, { scroll: false });
    if (!type || !bookingTypes.includes(type)) return;
    setType(type);
    const date = params.get(bookingParams.date);
    const time = params.get(bookingParams.time);
    if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
      setMonth(date.slice(0, 7));
      setDate(date);
      if (time && /^\d{2}:\d{2}$/.test(time)) setTime(time);
    }
    const cep = params.get(bookingParams.cep);
    if (type === "home" && cep) {
      const query = maskCep(cep);
      setAddressQuery(query);
      checkCoverageAction(query).then((r) => {
        if (r.ok) setCoverage(r.result.covered ? { status: "covered", query: r.query, area: r.result.area } : { status: "outside", query: r.query });
      });
    }
  }, [ready, setType, setMonth, setDate, setTime, setAddressQuery, setCoverage, router]);

  const submitCoverage = (e: React.FormEvent) => {
    e.preventDefault();
    cover.verify();
  };

  return (
    <BookingFrame step={1}>
      <StepProgress step={1} label={<ResponsiveText {...c.progress.type} />} />
      <h1
        ref={titleRef}
        tabIndex={-1}
        className="text-headline-lg-mobile text-primary outline-none md:text-headline-lg"
      >
        {c.type.title}
      </h1>

      {/* Os cartões já aparecem na renderização do servidor; só o estado vem depois */}
      <RadioCardGroup legend={c.type.legend} legendHidden className="gap-4">
        {bookingTypes.map((type) => {
          const option = c.type.options[type];
          return (
            <RadioCard
              key={type}
              name="booking-type"
              value={type}
              icon={<Icon name={bookingTypeIcons[type]} />}
              title={option.title}
              description={<ResponsiveText {...option.description} />}
              price={option.price}
              checked={ready && state.type === type}
              onChange={() => setType(type)}
            />
          );
        })}
      </RadioCardGroup>

      {home ? (
        <form
          onSubmit={submitCoverage}
          noValidate
          className="flex flex-col gap-4 rounded bg-surface-container-low p-4 md:p-6"
        >
          <h2 className="text-headline-md-mobile text-primary md:text-headline-md">{c.type.coverage.title}</h2>
          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <TextField
              wrapperClassName="md:flex-1"
              label={c.type.coverage.label}
              placeholder={c.type.coverage.placeholder}
              value={cover.query}
              onChange={(e) => cover.change(e.target.value)}
              error={cover.error}
              autoComplete="postal-code"
          inputMode="numeric"
              enterKeyHint="search"
              name="coverage"
            />
            <Button
              type="submit"
              variant="secondary"
              icon={<Icon name="search" />}
              loading={cover.pending}
              className={cover.error ? "md:mb-9" : undefined}
            >
              {cover.pending ? c.type.coverage.verifying : c.type.coverage.verify}
            </Button>
          </div>
          <div role="status" aria-live="polite">
            {state.coverage.status === "covered" ? (
              <p className="flex items-start gap-3 text-label-lg text-secondary">
                <Icon name="check-circle" className="mt-0.5 shrink-0" />
                <span>
                  <ResponsiveText {...c.type.coverage.covered(state.coverage.area)} />
                </span>
              </p>
            ) : null}
          </div>
          {state.coverage.status === "outside" ? (
            <p role="alert" className="flex items-start gap-3 text-label-lg text-error">
              <Icon name="alert" className="mt-0.5 shrink-0" />
              <span>{c.type.coverage.outside}</span>
            </p>
          ) : null}
        </form>
      ) : null}

      {home ? (
        <p className="flex items-start gap-3 text-body-md text-on-surface md:rounded md:bg-surface-container md:p-5">
          <Icon name="card" className="mt-0.5 hidden shrink-0 md:block" />
          <span>
            <ResponsiveText {...c.type.payment.home} />
          </span>
        </p>
      ) : null}

      <div className="flex flex-col gap-2">
        {home && state.coverage.status === "idle" ? (
          <p id="type-hint" className="text-body-sm text-on-surface-variant md:text-right">
            {c.type.coverage.pending}
          </p>
        ) : null}
        <StepActions>
          <span aria-hidden className="hidden md:block" />
          <Button
            type="button"
            icon={<Icon name="arrow-right" />}
            disabled={!ready || !canContinue}
            aria-describedby={home && state.coverage.status === "idle" ? "type-hint" : undefined}
            onClick={goNext}
          >
            {c.actions.next}
          </Button>
        </StepActions>
      </div>

      <WhatsAppHelp
        className="xl:hidden"
        question={c.aside.help.question}
        link={c.aside.help.link}
        message={c.aside.help.message}
      />
    </BookingFrame>
  );
}
