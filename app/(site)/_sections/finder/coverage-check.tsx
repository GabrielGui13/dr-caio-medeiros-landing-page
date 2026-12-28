"use client";

import Link from "next/link";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { TextField } from "@/components/ui/text-field";
import { bookingPrefilled, bookingWithType } from "@/config/navigation";
import { homeContent } from "@/content/home";
import { checkCoverageAction } from "@/features/booking/actions/checkCoverage";
import { coverageSchema } from "@/features/booking/schemas/coverage";
import type { CoverageResult } from "@/features/booking/types";
import { maskCep, onlyDigits } from "@/lib/masks";

const c = homeContent.finder.coverage;

/* "Atende no seu bairro?": mesma verificação do agendamento (config/service-area.ts) */
export function CoverageCheck() {
  const [query, setQuery] = React.useState("");
  const [error, setError] = React.useState<string>();
  const [result, setResult] = React.useState<{ query: string; result: CoverageResult }>();
  const [pending, startTransition] = React.useTransition();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const local = coverageSchema.safeParse(query);
    if (!local.success) {
      setError(local.error.issues[0].message);
      return;
    }
    setError(undefined);
    startTransition(async () => {
      const r = await checkCoverageAction(query);
      if (!r.ok) setError(r.error);
      else setResult({ query: r.query, result: r.result });
    });
  };

  const isCep = result ? onlyDigits(result.query).length === 8 : false;

  return (
    <form onSubmit={submit} noValidate aria-labelledby="bairro-titulo" className="flex flex-col items-start gap-4">
      <h3 id="bairro-titulo" className="text-headline-lg-mobile text-primary lg:text-headline-lg">
        {c.title}
      </h3>
      <p className="text-body-md text-on-surface">{c.text}</p>
      <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-end">
        <TextField
          wrapperClassName="sm:flex-1 sm:max-w-80"
          label={c.field}
          placeholder={c.placeholder}
          value={query}
          onChange={(e) => {
            setQuery(maskCep(e.target.value));
            setResult(undefined);
            setError(undefined);
          }}
          error={error}
          autoComplete="postal-code"
          inputMode="numeric"
          enterKeyHint="search"
          name="cep"
        />
        <Button type="submit" icon={<Icon name="map-pin" />} loading={pending} className={error ? "sm:mb-9" : undefined}>
          {pending ? c.checking : c.submit}
        </Button>
      </div>
      <div role="status" aria-live="polite" className="w-full">
        {result?.result.covered ? (
          <div className="flex flex-col items-start gap-3">
            <p className="flex items-start gap-3 text-label-lg text-secondary">
              <Icon name="check-circle" aria-hidden className="mt-0.5 shrink-0" />
              {c.covered(result.result.area)}
            </p>
            <Button asChild variant="secondary" className="w-full sm:w-auto">
              <Link href={bookingPrefilled({ type: "home", cep: isCep ? result.query : undefined })}>
                <Icon name="home" />
                {c.coveredCta}
              </Link>
            </Button>
          </div>
        ) : result ? (
          <div className="flex flex-col items-start gap-3">
            <p className="flex items-start gap-3 text-label-lg text-on-surface">
              <Icon name="info" aria-hidden className="mt-0.5 shrink-0 text-primary" />
              <span>
                {c.outside} {c.outsideHint}
              </span>
            </p>
            <Button asChild variant="secondary" className="w-full sm:w-auto">
              <Link href={bookingWithType("video")}>
                <Icon name="video" />
                {c.outsideCta}
              </Link>
            </Button>
          </div>
        ) : null}
      </div>
    </form>
  );
}
