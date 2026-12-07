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
    text: "Escolha o jeito mais fácil para você. Respondemos em horário de atendimento.",
  },
  channels: {
    id: "canais",
    title: "Fale com a gente",
    whatsapp: {
      title: `WhatsApp · ${site.whatsapp}`,
      text: "A forma mais rápida. Mande mensagem ou áudio.",
      action: "Abrir conversa",
    },
    phone: {
      title: `Telefone · ${site.phone}`,
      text: "Ligue em horário de atendimento.",
      action: "Ligar agora",
    },
    email: {
      title: `E-mail · ${site.email}`,
      text: "Para enviar exames e documentos.",
      action: "Enviar e-mail",
    },
  },
  hours: {
    id: "horarios",
    title: "Horário de atendimento",
    caption: "Horário de atendimento por forma de consulta",
    rows: [
      {
        label: "Consultório",
        hours: "Segunda a sexta, 8h às 18h · Sábado, 8h às 12h",
        clinicOnly: true,
      },
      {
        label: "Atendimento em casa",
        hours: "Segunda a sexta, [faixa de horário] — combinado no agendamento",
      },
      {
        label: "Consulta por vídeo",
        hours: "Segunda a sexta, [faixa de horário]",
      },
      { label: "Domingos e feriados", hours: "Fechado" },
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
