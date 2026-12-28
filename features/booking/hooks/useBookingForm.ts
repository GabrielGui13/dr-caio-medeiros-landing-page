"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import * as React from "react";

import { createDetailsSchema, detailsDefaults, type DetailsFormValues } from "../schemas/details";
import type { DetailsDraft } from "../context/reducer";

/* Formulário da etapa 3: valida ao sair do campo (onTouched) e no envio */
export function useBookingForm(requireAddress: boolean, draft?: DetailsDraft) {
  const schema = React.useMemo(() => createDetailsSchema(requireAddress), [requireAddress]);
  return useForm<DetailsFormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    // Consentimentos sempre desmarcados (LGPD); o resto volta do rascunho, se houver
    defaultValues: { ...detailsDefaults, ...draft },
  });
}
