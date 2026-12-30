import { z } from "zod";

import { birthDateField, emailField, nameField, phoneField } from "./fields";

const REQUIRED_ADDRESS = "Informe o endereço com rua, número e complemento.";

/*
 * Etapa 3. Um só schema para o formulário (navegador) e para a Server Action.
 * Os consentimentos começam desmarcados (LGPD).
 */
export const createDetailsSchema = (requireAddress: boolean, requireEmail = false) =>
  z
  .object({
    who: z.enum(["self", "other"]),
    patientName: z.string(),
    birthDate: z.string(),
    patientPhone: z.string(),
    email: emailField,
    address: z.string(),
    reason: z.string().max(1000, "Escreva até 1000 caracteres."),
    requesterName: z.string(),
    relationship: z.string(),
    requesterPhone: z.string(),
    notifyTo: z.enum(["requester", "patient", "both"]),
    consentHealth: z.boolean(),
    consentPrivacy: z.boolean(),
    consentReminder: z.boolean(),
  })
  .superRefine((data, ctx) => {
    const check = (path: keyof typeof data, schema: z.ZodType, value: string) => {
      const parsed = schema.safeParse(value);
      if (!parsed.success) {
        ctx.addIssue({ code: "custom", path: [path], message: parsed.error.issues[0].message });
      }
    };

    const other = data.who === "other";
    check(
      "patientName",
      nameField(other ? "Informe o nome completo do paciente." : "Informe o seu nome completo."),
      data.patientName,
    );
    check("birthDate", birthDateField, data.birthDate);
    // O endereço só é pedido na visita em casa
    if (requireAddress) check("address", z.string().trim().min(1, REQUIRED_ADDRESS), data.address);
    // Por vídeo, o convite com o link da chamada vai para este e-mail
    if (requireEmail && data.email.trim() === "") {
      ctx.addIssue({ code: "custom", path: ["email"], message: "Informe o e-mail: o convite com o link da chamada chega por ele." });
    }

    if (other) {
      check("requesterName", nameField("Informe o seu nome."), data.requesterName);
      check("relationship", z.string().trim().min(1, "Informe o parentesco, por exemplo: filha."), data.relationship);
      check("requesterPhone", phoneField, data.requesterPhone);
      // O celular do paciente só é pedido se ele também receber as mensagens
      if (data.notifyTo !== "requester") check("patientPhone", phoneField, data.patientPhone);
    } else {
      check("patientPhone", phoneField, data.patientPhone);
    }

    if (data.reason.trim().length > 0 && !data.consentHealth) {
      ctx.addIssue({
        code: "custom",
        path: ["consentHealth"],
        message: "Para usar o motivo da consulta, precisamos da sua autorização.",
      });
    }
    if (!data.consentPrivacy) {
      ctx.addIssue({
        code: "custom",
        path: ["consentPrivacy"],
        message: "Para continuar, aceite a Política de Privacidade.",
      });
    }
  });

/** Etapa 3 completa (visita em casa) */
export const detailsSchema = createDetailsSchema(true);

export type DetailsFormValues = z.infer<typeof detailsSchema>;

/** Valores iniciais (autorizações desmarcadas até a pessoa marcar) */
export const detailsDefaults: DetailsFormValues = {
  who: "self",
  patientName: "",
  birthDate: "",
  patientPhone: "",
  email: "",
  address: "",
  reason: "",
  requesterName: "",
  relationship: "",
  requesterPhone: "",
  notifyTo: "requester",
  consentHealth: false,
  consentPrivacy: false,
  consentReminder: false,
};
