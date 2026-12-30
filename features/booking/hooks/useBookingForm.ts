"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import * as React from "react";

import { createDetailsSchema, detailsDefaults, type DetailsFormValues } from "../schemas/details";
import type { DetailsDraft } from "../context/reducer";
import type { BookingType } from "../types";

/* Formulário da etapa 3: valida ao sair do campo (onTouched) e no envio; tudo volta do rascunho */
export function useBookingForm(type: BookingType, draft?: DetailsDraft) {
  const schema = React.useMemo(() => createDetailsSchema(type === "home", type === "video"), [type]);
  return useForm<DetailsFormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { ...detailsDefaults, ...draft },
  });
}
