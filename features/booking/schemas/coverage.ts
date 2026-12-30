import { z } from "zod";

import { onlyDigits } from "@/lib/masks";

/** Área atendida: só pelo CEP (8 números); a lista fica em config/service-area.ts */
export const coverageSchema = z
  .string()
  .trim()
  .superRefine((value, ctx) => {
    const digits = onlyDigits(value);
    if (digits.length === 0) {
      ctx.addIssue({ code: "custom", message: "Digite o CEP do endereço." });
    } else if (digits.length < 8) {
      ctx.addIssue({ code: "custom", message: "Confira o CEP: são 8 números." });
    }
  });
