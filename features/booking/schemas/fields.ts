import { z } from "zod";

import { birthDateToISO, onlyDigits } from "@/lib/masks";

/* Peças reutilizadas pelos schemas. Mensagens em português claro, como no Figma. */

export const nameField = (empty: string) =>
  z
    .string()
    .trim()
    .min(1, empty)
    .refine((v) => v.length === 0 || v.split(/\s+/).length >= 2, "Escreva o nome e o sobrenome.");

/** Celular com DDD: (84) 99999-1234 */
export const phoneField = z
  .string()
  .trim()
  .superRefine((value, ctx) => {
    const digits = onlyDigits(value);
    if (digits.length === 0) {
      ctx.addIssue({ code: "custom", message: "Informe o celular com DDD." });
    } else if (digits.length < 11) {
      ctx.addIssue({ code: "custom", message: "Confira o número: faltam dígitos." });
    } else if (Number(digits.slice(0, 2)) < 11 || digits[2] !== "9") {
      ctx.addIssue({ code: "custom", message: "Confira o número: use o DDD e o 9 no começo do celular." });
    }
  });

export const birthDateField = z.string().trim().superRefine((value, ctx) => {
  if (value.length === 0) {
    ctx.addIssue({ code: "custom", message: "Informe a data de nascimento." });
    return;
  }
  const iso = birthDateToISO(value);
  if (!iso) {
    ctx.addIssue({ code: "custom", message: "Confira a data: use dia/mês/ano, por exemplo 12/03/1948." });
    return;
  }
  const today = new Date().toISOString().slice(0, 10);
  if (iso >= today) {
    ctx.addIssue({ code: "custom", message: "A data de nascimento precisa ser no passado." });
  } else if (iso < "1900-01-01") {
    ctx.addIssue({ code: "custom", message: "Confira o ano de nascimento." });
  }
});

export const emailField = z
  .string()
  .trim()
  .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), "Confira o e-mail: falta algo, como o @ ou o final .com.");
