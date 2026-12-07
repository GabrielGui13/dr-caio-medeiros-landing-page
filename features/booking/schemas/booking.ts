import { z } from "zod";

import { features } from "@/config/features";
import { coverageSchema } from "./coverage";
import { detailsSchema } from "./details";

const types = features.clinic ? (["home", "video", "clinic"] as const) : (["home", "video"] as const);

/* Pedido completo (etapas 1 a 3), validado no servidor */
export const bookingSchema = z
  .object({
    type: z.enum(types),
    cep: z.string(),
    neighborhood: z.string(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Escolha o dia."),
    time: z.string().regex(/^\d{2}:\d{2}$/, "Escolha o horário."),
    details: detailsSchema,
  })
  .superRefine((data, ctx) => {
    if (data.type === "home" && !coverageSchema.safeParse(data.cep).success) {
      ctx.addIssue({ code: "custom", path: ["cep"], message: "Confira o CEP ou o bairro." });
    }
  });

export { coverageSchema, detailsSchema };
