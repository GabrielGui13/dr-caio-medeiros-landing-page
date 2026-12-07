import { z } from "zod";

import { onlyDigits } from "@/lib/masks";

/** "CEP ou bairro": com número é CEP (8 dígitos); sem número, nome do bairro */
export const coverageSchema = z
  .string()
  .trim()
  .superRefine((value, ctx) => {
    if (value.length === 0) {
      ctx.addIssue({ code: "custom", message: "Digite o CEP ou o bairro." });
    } else if (/\d/.test(value)) {
      if (onlyDigits(value).length < 8) {
        ctx.addIssue({ code: "custom", message: "Confira o CEP: faltam dígitos." });
      }
    } else if (value.length < 3) {
      ctx.addIssue({ code: "custom", message: "Digite o nome do bairro completo." });
    }
  });
