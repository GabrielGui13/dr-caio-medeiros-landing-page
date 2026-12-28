import { site } from "@/config/site";
import { byClinic } from "@/lib/features";

/*
 * Textos da página Contato (Figma "Desktop / 08 Contato").
 * Tudo que cita consultório tem as duas versões e só aparece com features.clinic ligado.
 * WhatsApp, e-mail e Instagram vêm de config/site.ts (não há telefone para ligação).
 */
export const contactContent = {
  seo: {
    title: "Contato",
    description: byClinic(
      "Fale com o Dr. Caio Medeiros por WhatsApp, e-mail ou Instagram. Veja horários de atendimento e como chegar ao consultório.",
      "Fale com o Dr. Caio Medeiros por WhatsApp, e-mail ou Instagram e veja os horários de atendimento.",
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
    instagram: {
      label: "Instagram",
      value: site.instagram.handle,
      text: {
        desktop: "Dicas de saúde e novidades do atendimento.",
        mobile: "Dicas de saúde.",
      },
      action: "Abrir Instagram",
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
          desktop: "Segunda a sexta, em horário comercial, pelo site",
          mobile: "Seg. a sex., horário comercial",
        },
      },
      {
        label: { desktop: "Consulta por vídeo", mobile: "Por vídeo" },
        hours: {
          desktop: "Segunda a sexta, em horário comercial",
          mobile: "Seg. a sex., horário comercial",
        },
      },
      {
        label: { desktop: "Noites, fins de semana e feriados", mobile: "Noites e feriados" },
        hours: {
          desktop: "Visita em casa combinada pelo WhatsApp (valores em Serviços)",
          mobile: "Em casa, pelo WhatsApp",
        },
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
