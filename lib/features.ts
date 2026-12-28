import { features } from "@/config/features";

/*
 * Arquivos que chegam ao navegador (config/site.ts, content/booking.ts, content/layout.ts)
 * não usam byClinic(): comparam com uma constante local
 * `process.env.NEXT_PUBLIC_FEATURE_CLINIC === "true"` (copiada de features.clinic em
 * next.config.ts), para o minificador apagar o texto do consultório do JavaScript.
 */

/**
 * Escolhe o texto (ou valor) conforme o consultório esteja ligado ou não.
 * Ex.: byClinic("Em casa, por vídeo ou no consultório", "Em casa ou por vídeo")
 */
export function byClinic<T>(withClinic: T, withoutClinic: T): T {
  return features.clinic ? withClinic : withoutClinic;
}
