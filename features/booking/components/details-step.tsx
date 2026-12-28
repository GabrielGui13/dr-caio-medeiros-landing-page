"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";
import type { FieldPath } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { describedBy } from "@/components/ui/field-message";
import { Icon } from "@/components/ui/icon";
import { CopyText } from "@/components/ui/responsive-text";
import { TextArea, TextField } from "@/components/ui/text-field";
import { FieldMessage } from "@/components/ui/field-message";
import { bookingContent as c, bookingTypeIcons } from "@/content/booking";
import { features } from "@/config/features";
import { routes } from "@/config/navigation";
import { formatShortDate } from "@/lib/date";
import { maskBirthDate, maskPhone } from "@/lib/masks";
import { cn } from "@/lib/utils";
import { createBookingAction } from "../actions/createBooking";
import type { DetailsDraft } from "../context/reducer";
import { useBooking } from "../hooks/useBooking";
import { useBookingForm } from "../hooks/useBookingForm";
import { useBookingStep } from "../hooks/useBookingStep";
import { detailsDefaults, type DetailsFormValues } from "../schemas/details";
import { bookingPrice } from "../pricing";
import { minutesApart } from "../services/slots";
import type { BookingInput, BookingType, NextSlot } from "../types";
import { BookingFrame, StepActions, StepProgress } from "./booking-frame";
import { ChoiceOption } from "./choice-option";

const sectionTitle = "border-b border-border pb-2 text-headline-md-mobile text-primary md:text-headline-md";

/* Etapa 3: dados de quem será atendido */
export function DetailsStep() {
  const { state } = useBooking();
  const { ready, titleRef, goBack } = useBookingStep(3);

  return (
    <BookingFrame step={3}>
      <StepProgress step={3} label={c.progress.details.desktop} />
      {ready && state.type && state.date && state.time ? (
        <Summary type={state.type} date={state.date} time={state.time} />
      ) : null}
      <h1
        ref={titleRef}
        tabIndex={-1}
        className="text-headline-lg-mobile text-primary outline-none md:text-headline-lg"
      >
        {c.details.title}
      </h1>
      {ready && state.type ? (
        <DetailsForm type={state.type} draft={state.details} onBack={goBack} />
      ) : (
        <div role="status" aria-busy className="h-72 rounded bg-surface-container-high motion-safe:animate-pulse">
          <span className="sr-only">{c.loading}</span>
        </div>
      )}
    </BookingFrame>
  );
}

/* Faixa com a escolha das etapas 1 e 2 e o link "Alterar" */
function Summary({ type, date, time }: { type: BookingType; date: string; time: string }) {
  const option = c.type.options[type];
  return (
    <div
      role="group"
      aria-label={c.details.summaryLabel}
      className="flex flex-col gap-3 rounded bg-surface-container-low px-4 py-3 text-label-lg text-on-surface md:flex-row md:items-center md:gap-8"
    >
      <span className="flex items-center gap-3">
        <Icon name={bookingTypeIcons[type]} className="shrink-0 text-primary" />
        {option.title} · {bookingPrice(type, date, time).text}
      </span>
      <span className="flex items-center gap-3 md:flex-1">
        <Icon name="calendar" className="shrink-0 text-primary" />
        {formatShortDate(date)} · {time}
      </span>
      <Link
        href={routes.bookingSchedule}
        className="flex min-h-14 items-center self-start rounded text-primary underline underline-offset-4 md:min-h-0 md:self-auto"
      >
        {c.actions.change}
      </Link>
    </div>
  );
}

function DetailsForm({
  type,
  draft,
  onBack,
}: {
  type: BookingType;
  draft?: DetailsDraft;
  onBack: () => void;
}) {
  const router = useRouter();
  const { state, saveDetails, submitStart, submitError, submitSuccess } = useBooking();
  const home = type === "home";
  const video = type === "video";
  const form = useBookingForm(type, draft);
  const { register, watch, handleSubmit, getValues, setError, formState } = form;
  const { errors, isValid } = formState;

  const who = watch("who");
  const notifyTo = watch("notifyTo");
  const other = who === "other";
  const submitting = state.submit.status === "submitting";
  const serverError = state.submit.status === "error" ? state.submit.error : undefined;

  // Rascunho salvo a cada alteração (e ao sair da etapa): voltar, trocar o horário ou recarregar
  // a página não apaga nada. Só some ao sair do agendamento ou depois do envio.
  React.useEffect(() => {
    const save = () => saveDetails({ ...detailsDefaults, ...getValues() });
    const sub = form.watch(save);
    return () => {
      sub.unsubscribe();
      save();
    };
  }, [form, getValues, saveDetails]);

  // Campo com máscara: aplica antes de entregar o valor ao react-hook-form
  const masked = (name: FieldPath<DetailsFormValues>, mask: (v: string) => string) => {
    const reg = register(name);
    return {
      ...reg,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
        e.target.value = mask(e.target.value);
        return reg.onChange(e);
      },
    };
  };

  const err = (name: FieldPath<DetailsFormValues>) => errors[name]?.message as string | undefined;

  // Ao chegar (ou trocar o horário), confere se o horário continua livre: se alguém pegou antes,
  // as opções aparecem já aqui, antes de a pessoa preencher e enviar
  const { date, time } = state;
  React.useEffect(() => {
    if (!date || !time) return;
    const controller = new AbortController();
    const opts = { signal: controller.signal, cache: "no-store" as const };
    (async () => {
      const day = await fetch(`/api/availability?date=${date}&type=${type}`, opts).then((r) => r.json());
      const free = (day.slots as { time: string; available: boolean }[] | undefined)?.some(
        (s) => s.time === time && s.available,
      );
      if (free !== false) return;
      // Mesmo dia primeiro, depois os próximos da agenda
      const sameDay: NextSlot[] = (day.slots as { time: string; available: boolean }[])
        .filter((s) => s.available)
        .sort((a, b) => minutesApart(a.time, time) - minutesApart(b.time, time))
        .map((s) => ({ type, date, time: s.time }));
      const next = await fetch(`/api/availability?next=6&type=${type}`, opts).then((r) => r.json());
      const later = ((next.slots as NextSlot[] | undefined) ?? []).filter((s) => s.date !== date);
      submitError(c.details.alternatives.gone, undefined, [...sameDay, ...later].slice(0, 4));
    })().catch(() => {
      // Sem conexão agora: o servidor confere de novo no envio
    });
    return () => controller.abort();
  }, [date, time, type, submitError]);

  const onSubmit = handleSubmit(async (values) => {
    if (!state.date || !state.time) return;
    submitStart();
    const input: BookingInput = {
      type,
      cep: state.coverage.status === "covered" ? state.coverage.query : "",
      neighborhood: state.coverage.status === "covered" ? state.coverage.area : "",
      date: state.date,
      time: state.time,
      details: values,
    };
    const response = await createBookingAction(input);
    if (response.ok) {
      submitSuccess(response.result);
      router.push(routes.bookingConfirmation);
      return;
    }
    submitError(response.error, response.fieldErrors, response.alternatives);
    for (const [field, message] of Object.entries(response.fieldErrors ?? {})) {
      setError(field as FieldPath<DetailsFormValues>, { message });
    }
  });

  const requesterFirstName = watch("requesterName").trim().split(/\s+/)[0];
  const footnoteId = "details-footnote";
  const disabled = !isValid || submitting;

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8" aria-describedby={disabled ? footnoteId : undefined}>
      <fieldset className="m-0 flex min-w-0 flex-col gap-3 border-0 p-0">
        <legend className="mb-3 p-0 text-label-lg text-on-surface">{c.details.who.legend}</legend>
        <div className="grid gap-3 md:grid-cols-2">
          <ChoiceOption label={c.details.who.self} value="self" {...register("who")} />
          <ChoiceOption label={c.details.who.other} value="other" {...register("who")} />
        </div>
      </fieldset>

      {other ? (
        <section aria-labelledby="sec-requester" className="flex flex-col gap-6">
          <h2 id="sec-requester" className={sectionTitle}>
            {c.details.sections.requester}
          </h2>
          <div className="grid gap-6 md:grid-cols-[1fr_260px]">
            <TextField
              label={c.details.fields.requesterName.label}
              placeholder={c.details.fields.requesterName.placeholder}
              autoComplete="name"
              error={err("requesterName")}
              {...register("requesterName")}
            />
            <TextField
              label={c.details.fields.relationship.label}
              placeholder={c.details.fields.relationship.placeholder}
              autoComplete="off"
              error={err("relationship")}
              {...register("relationship")}
            />
          </div>
          <TextField
            label={c.details.fields.requesterPhone.label}
            placeholder={c.details.fields.requesterPhone.placeholder}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            error={err("requesterPhone")}
            {...masked("requesterPhone", maskPhone)}
          />
          {/* Quem marca para outra pessoa recebe o convite da agenda neste e-mail */}
          <TextField
            label={c.details.fields.requesterEmail.label}
            placeholder={c.details.fields.requesterEmail.placeholder}
            hint={video ? c.details.fields.emailVideo.hint : undefined}
            optional={!video}
            type="email"
            inputMode="email"
            autoComplete="email"
            error={err("email")}
            {...register("email")}
          />
        </section>
      ) : null}

      <section aria-labelledby={other ? "sec-patient" : undefined} className="flex flex-col gap-6">
        {other ? (
          <h2 id="sec-patient" className={sectionTitle}>
            {c.details.sections.patient}
          </h2>
        ) : null}
        <div className="grid gap-6 md:grid-cols-[1fr_260px]">
          <TextField
            label={other ? c.details.fields.patientName.label : c.details.fields.name.label}
            placeholder={other ? c.details.fields.patientName.placeholder : c.details.fields.name.placeholder}
            autoComplete={other ? "off" : "name"}
            error={err("patientName")}
            {...register("patientName")}
          />
          <TextField
            label={c.details.fields.birthDate.label}
            placeholder={c.details.fields.birthDate.placeholder}
            hint={c.details.fields.birthDate.hint}
            inputMode="numeric"
            autoComplete="off"
            maxLength={10}
            error={err("birthDate")}
            {...masked("birthDate", maskBirthDate)}
          />
        </div>

        {!other ? (
          <div className="grid gap-6 md:grid-cols-2">
            <TextField
              label={c.details.fields.phone.label}
              placeholder={c.details.fields.phone.placeholder}
              hint={c.details.fields.phone.hint}
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              error={err("patientPhone")}
              {...masked("patientPhone", maskPhone)}
            />
            <TextField
              label={video ? c.details.fields.emailVideo.label : c.details.fields.email.label}
              placeholder={c.details.fields.email.placeholder}
              hint={video ? c.details.fields.emailVideo.hint : undefined}
              optional={!video}
              type="email"
              inputMode="email"
              autoComplete="email"
              error={err("email")}
              {...register("email")}
            />
          </div>
        ) : null}

        {home ? (
          <TextField
            label={c.details.fields.address.label}
            placeholder={c.details.fields.address.placeholder}
            hint={state.coverage.status === "covered" ? c.details.addressHint(state.coverage.area) : undefined}
            autoComplete="street-address"
            error={err("address")}
            {...register("address")}
          />
        ) : null}

        <TextArea
          label={c.details.fields.reason.label}
          placeholder={c.details.fields.reason.placeholder}
          hint={other ? c.details.fields.reason.hintOther : c.details.fields.reason.hint}
          optional
          error={err("reason")}
          {...register("reason")}
        />
      </section>

      {other ? (
        <fieldset className="m-0 flex min-w-0 flex-col gap-3 border-0 p-0">
          <legend className={cn(sectionTitle, "mb-3 w-full")}><CopyText>{c.details.sections.notify}</CopyText></legend>
          <ChoiceOption
            value="requester"
            label={requesterFirstName ? c.details.notify.requester(requesterFirstName) : c.details.notify.requesterFallback}
            {...register("notifyTo")}
          />
          <ChoiceOption value="patient" label={c.details.notify.patient} {...register("notifyTo")} />
          <ChoiceOption value="both" label={c.details.notify.both} {...register("notifyTo")} />
          {notifyTo !== "requester" ? (
            <TextField
              wrapperClassName="mt-3"
              label={c.details.fields.patientPhone.label}
              placeholder={c.details.fields.patientPhone.placeholder}
              type="tel"
              inputMode="tel"
              autoComplete="off"
              error={err("patientPhone")}
              {...masked("patientPhone", maskPhone)}
            />
          ) : null}
        </fieldset>
      ) : null}

      <div className="flex flex-col">
        <Checkbox
          label={other ? c.details.consents.healthOther : c.details.consents.health}
          error={err("consentHealth")}
          {...register("consentHealth")}
        />
        <Checkbox
          label={
            <>
              {c.details.consents.privacyBefore}
              {features.privacyPolicy ? (
                <Link href={routes.privacy} target="_blank" rel="noopener noreferrer">
                  {c.details.consents.privacyLink}
                </Link>
              ) : (
                c.details.consents.privacyLink
              )}
              {c.details.consents.privacyAfter}
            </>
          }
          error={err("consentPrivacy")}
          {...register("consentPrivacy")}
        />
        <Checkbox label={c.details.consents.reminder} {...register("consentReminder")} />
      </div>

      {serverError ? (
        <FieldMessage id="details-server-error" tone="error">
          {serverError}
        </FieldMessage>
      ) : null}
      {state.submit.status === "error" && state.submit.alternatives ? (
        <SlotAlternatives type={type} slots={state.submit.alternatives} />
      ) : null}

      <div className="flex flex-col gap-4">
        <StepActions>
          <Button type="button" variant="secondary" icon={<Icon name="arrow-left" />} onClick={onBack} disabled={submitting}>
            {c.actions.back}
          </Button>
          <Button
            type="submit"
            icon={<Icon name="check" />}
            loading={submitting}
            disabled={disabled && !submitting}
            aria-describedby={describedBy(disabled && footnoteId)}
          >
            {home ? c.details.submit.home : c.details.submit.confirm}
          </Button>
        </StepActions>
        <p id={footnoteId} className="text-body-sm text-on-surface-variant">
          {other ? c.details.footnoteOther : <CopyText>{c.details.footnote}</CopyText>}
        </p>
      </div>
    </form>
  );
}

/*
 * Horário ocupado: os próximos livres do mesmo tipo, para trocar ali mesmo.
 * Os dados do formulário ficam como estão; a pessoa só confere e envia de novo.
 */
function SlotAlternatives({ type, slots }: { type: BookingType; slots: NextSlot[] }) {
  const { setSlot } = useBooking();
  const [changed, setChanged] = React.useState("");
  const a = c.details.alternatives;
  return (
    <section aria-labelledby="alt-title" className="flex flex-col gap-3 rounded bg-surface-container-low p-4 md:p-6">
      <h2 id="alt-title" className="text-headline-md-mobile text-primary md:text-headline-md">
        {a.title}
      </h2>
      {slots.length === 0 ? (
        <p className="text-body-md text-on-surface">{a.none}</p>
      ) : (
        <ul role="list" className="grid gap-3 md:grid-cols-2">
          {slots.map((s) => (
            <li key={`${s.date}-${s.time}`}>
              <button
                type="button"
                onClick={() => {
                  setSlot(s.date, s.time);
                  setChanged(a.changed(formatShortDate(s.date), s.time));
                }}
                className="flex min-h-14 w-full items-center justify-between gap-3 rounded border-2 border-primary bg-surface-container-lowest px-4 py-3 text-left text-label-lg text-primary hover:bg-surface-container"
              >
                {a.pick(formatShortDate(s.date), s.time, bookingPrice(type, s.date, s.time).text)}
                <Icon name="arrow-right" className="shrink-0" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <Link href={routes.bookingSchedule} className="inline-flex min-h-14 items-center self-start rounded text-primary underline underline-offset-4">
        {a.more}
      </Link>
      <p role="status" className="sr-only">
        {changed}
      </p>
    </section>
  );
}
