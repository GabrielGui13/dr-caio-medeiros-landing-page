import { formatPrice, pricing } from "@/config/pricing";
import { serviceAreaNames } from "@/config/service-area";
import { site } from "@/config/site";

/* Resolvido no build: com a flag desligada o minificador apaga o texto do consultório */
const clinicEnabled = process.env.NEXT_PUBLIC_FEATURE_CLINIC === "true";

/*
 * Textos da página inicial (Figma "Desktop / 01 Início — Proposta v2", página "✨ Proposta v2 — Início").
 * Valores de contato e preços vêm de `site`. A trajetória completa (datas e lugares) fica em content/about.ts.
 */
export const homeContent = {
  hero: {
    title: "Medicina humanizada baseada em evidências",
    subtitle:
      "Consulta sem pressa na sala da sua casa ou por vídeo, também aos fins de semana. Com tempo para ouvir, examinar e explicar.",
    book: "Agendar consulta",
    whatsapp: "Falar no WhatsApp",
    crm: site.crm,
    specialty: "Médico generalista · todas as idades",
    area: `Em casa: ${serviceAreaNames}`,
    tag: { name: site.name, role: site.role },
  },
  /** Faixa com as duas ferramentas: área atendida e próximos horários */
  finder: {
    label: "Encontre um horário",
    coverage: {
      title: "Atende no seu bairro?",
      text: `Por enquanto, a visita em casa vai a ${serviceAreaNames}. Digite o CEP e confira.`,
      field: "CEP",
      placeholder: "Ex.: 59090-000",
      submit: "Verificar",
      checking: "Verificando…",
      covered: (area: string) => `Sim, o Dr. Caio atende em ${area}.`,
      coveredCta: "Agendar visita em casa",
      outside: "A visita em casa ainda não chega nesse endereço.",
      outsideHint: "Por vídeo, o Dr. Caio atende você de qualquer lugar.",
      outsideCta: "Agendar por vídeo",
    },
    slots: {
      title: "Próximos horários livres",
      text: "Direto da agenda do Dr. Caio, agora. Toque em um e o agendamento já abre preenchido.",
      loading: "Buscando horários na agenda…",
      empty: "A agenda dos próximos dias está cheia. Veja as datas seguintes.",
      error: "Não foi possível abrir a agenda agora. Veja os horários na página de agendamento.",
      all: "Ver todos os horários",
      today: "Hoje",
      tomorrow: "Amanhã",
      type: { home: "Em casa", video: "Por vídeo", clinic: clinicEnabled ? "No consultório" : "" },
    },
  },
  services: {
    title: "Onde fica melhor para você?",
    all: "Ver todos os serviços",
    items: [
      {
        id: "em-casa",
        type: "home",
        icon: "home",
        title: "Na sua casa",
        text: "Sem trânsito, sem sala de espera, sem tirar ninguém da cama. O Dr. Caio chega com a maleta e examina você onde fica mais à vontade.",
        area: `Em ${serviceAreaNames}, também aos fins de semana.`,
        price: site.services.home.from,
        rates: `Noite, fim de semana ou feriado: ${formatPrice(pricing.home.noturna)} a ${formatPrice(pricing.home.feriadoOuMadrugada)}`,
        cta: "Agendar visita em casa",
      },
      {
        id: "video",
        type: "video",
        icon: "video",
        title: "Por vídeo",
        text: "Para mostrar exames, ajustar remédios e tirar dúvidas. Quem mora em outra cidade entra na mesma chamada.",
        area: "De qualquer lugar, à tarde em dias úteis.",
        price: `${site.services.video.price} por consulta`,
        rates: "Receita e atestado com assinatura digital",
        cta: "Agendar consulta por vídeo",
      },
    ],
  },
  army: {
    title: "Preparado para o imprevisto.",
    text: "Dois anos de estágio no pronto atendimento, a certificação internacional em suporte avançado de vida e o serviço como oficial médico do Exército. Uma formação feita para manter a calma quando mais importa.",
    facts: [
      { icon: "activity", text: "Estágio em urgência e emergência no Hospital Café Filho" },
      { icon: "heart", text: "ACLS: suporte avançado de vida em cardiologia" },
      { icon: "award", text: "Oficial médico do Exército Brasileiro" },
    ],
    image: "inicio-exercito",
    gallery: ["inicio-ambulancia", "inicio-campo"],
    cta: "Conhecer a trajetória",
  },
  steps: {
    title: "Agendar leva uns 2 minutos.",
    text: "Dá para marcar para você, para o seu pai, a sua mãe ou quem você cuida.",
    items: [
      { title: "Em casa ou por vídeo", text: "O valor aparece antes de qualquer outra coisa." },
      { title: "O dia e a hora", text: "Só aparece o que está livre de verdade na agenda." },
      { title: "Confirmação no WhatsApp", text: "No número que você informar, com o resumo da consulta." },
    ],
    cta: "Começar agendamento",
  },
  about: {
    title: "Médico de família, como antigamente.",
    text: "Aquele que conhece a casa, lembra dos remédios de cada um e explica sem pressa. Clínica geral para a família inteira, com o mesmo cuidado na sua sala ou na tela do celular.",
    cta: "Conhecer o Dr. Caio",
    image: "inicio-conheca",
  },
  contact: {
    title: "Ficou alguma dúvida?",
    text: "Pergunte antes de marcar. Responder também é cuidar.",
    whatsapp: "Falar no WhatsApp",
    instagram: "Ver o Instagram",
  },
} as const;
