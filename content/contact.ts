import { site } from "@/config/site";
import { byClinic } from "@/lib/features";

/*
 * Textos da página Contato (Figma "Desktop / 08 Contato").
 * Tudo que cita consultório tem as duas versões e só aparece com features.clinic ligado.
 * Telefones e e-mail vêm de config/site.ts. "[faixa de horário]" é placeholder.
 */
export const contactContent = {
  seo: {
    title: "Contato",
    description: byClinic(
      "Fale com o Dr. Caio Medeiros por WhatsApp, telefone ou e-mail. Veja horários de atendimento e como chegar ao consultório.",
      "Fale com o Dr. Caio Medeiros por WhatsApp, telefone ou e-mail e veja os horários de atendimento.",
    ),
  },
  intro: {
    title: "Contato",
    text: {
      desktop: "Escolha o jeito mais fácil para você. Respondemos em horário de atendimento.",
      mobile: "Escolha o jeito mais fácil para você.",
    },
  },
  channels: {
    id: "canais",
    title: "Fale com a gente",
    whatsapp: {
      label: "WhatsApp",
      value: site.whatsapp,
      text: {
        desktop: "A forma mais rápida. Mande mensagem ou áudio.",
        mobile: "A forma mais rápida.",
      },
      action: "Abrir conversa",
    },
    phone: {
      label: "Telefone",
      value: site.phone,
      text: {
        desktop: "Ligue em horário de atendimento.",
        mobile: "Em horário de atendimento.",
      },
      action: "Ligar agora",
    },
    email: {
      label: "E-mail",
      value: site.email,
      text: {
        desktop: "Para enviar exames e documentos.",
        mobile: "Para enviar exames.",
      },
      action: "Enviar e-mail",
    },
  },
  hours: {
    id: "horarios",
    title: "Horário de atendimento",
    caption: "Horário de atendimento por forma de consulta",
    rows: [
      {
        label: { desktop: "Consultório", mobile: "Consultório" },
        hours: {
          desktop: "Segunda a sexta, 8h às 18h · Sábado, 8h às 12h",
          mobile: "Seg. a sex., 8h às 18h · Sáb., 8h às 12h",
        },
        clinicOnly: true,
      },
      {
        label: { desktop: "Atendimento em casa", mobile: "Em casa" },
        hours: {
          desktop: "Segunda a sexta, [faixa de horário] — combinado no agendamento",
          mobile: "Seg. a sex., [faixa] — combinado",
        },
      },
      {
        label: { desktop: "Consulta por vídeo", mobile: "Por vídeo" },
        hours: {
          desktop: "Segunda a sexta, [faixa de horário]",
          mobile: "Seg. a sex., [faixa]",
        },
      },
      {
        label: { desktop: "Domingos e feriados", mobile: "Domingos e feriados" },
        hours: { desktop: "Fechado", mobile: "Fechado" },
      },
    ],
  },
  /** Só renderizado com features.clinic */
  address: {
    id: "endereco",
    title: "Consultório",
    mapLabel: "Mapa do consultório",
    perks: [
      { icon: "parking", text: "Estacionamento no local" },
      { icon: "accessibility", text: "Acesso sem degraus" },
    ],
    directions: "Como chegar",
  },
} as const;
