"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { detailsDefaults, detailsSchema, type DetailsFormValues } from "../schemas/details";
import type { DetailsDraft } from "../context/reducer";

/* Formulário da etapa 3: valida ao sair do campo (onTouched) e no envio */
export function useBookingForm(draft?: DetailsDraft) {
  return useForm<DetailsFormValues>({
    resolver: zodResolver(detailsSchema),
    mode: "onTouched",
    // Consentimentos sempre desmarcados (LGPD); o resto volta do rascunho, se houver
    defaultValues: { ...detailsDefaults, ...draft },
  });
}
