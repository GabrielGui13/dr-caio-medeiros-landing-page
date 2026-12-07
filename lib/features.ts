import { features } from "@/config/features";

/**
 * Escolhe o texto (ou valor) conforme o consultório esteja ligado ou não.
 * Ex.: byClinic("Em casa, por vídeo ou no consultório", "Em casa ou por vídeo")
 */
export function byClinic<T>(withClinic: T, withoutClinic: T): T {
  return features.clinic ? withClinic : withoutClinic;
}
