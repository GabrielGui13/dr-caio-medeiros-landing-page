import { site } from "@/config/site";

/* Resolvido no build: com a flag desligada o minificador apaga o texto do consultório */
const clinicEnabled = process.env.NEXT_PUBLIC_FEATURE_CLINIC === "true";

/*
 * Textos da página inicial (Figma "Desktop / 01 Início — Proposta v2", página "✨ Proposta v2 — Início").
 * Valores de contato e preços vêm de `site`; textos provisórios até a revisão do Dr. Caio.
 */
export const homeContent = {
  hero: {
    title: "Clínico geral na sua casa.",
    subtitle: "Tenente médico do Exército. Consulta sem pressa, em casa ou por vídeo, para toda a família.",
    book: "Agendar consulta",
    whatsapp: "Falar no WhatsApp",
    crm: site.crm,
    specialty: "Clínica geral · todas as idades",
    tag: { name: site.name, role: "Tenente médico do Exército" },
  },
  /** Faixa com as duas ferramentas: área atendida e próximos horários */
  finder: {
    label: "Encontre um horário",
    coverage: {
      title: "Atende no seu bairro?",
      text: "Digite o CEP ou o bairro e saiba na hora se o Dr. Caio vai até você.",
      field: "CEP ou bairro",
      placeholder: "Ex.: 59000-000 ou Centro",
      submit: "Verificar",
      checking: "Verificando…",
      covered: (area: string) => `Sim, o Dr. Caio atende na sua região (${area}).`,
      coveredCta: "Agendar visita em casa",
      outside: "Ainda não atendemos em casa nesse endereço.",
      outsideHint: "A consulta por vídeo funciona de qualquer lugar.",
      outsideCta: "Agendar por vídeo",
    },
    slots: {
      title: "Próximos horários livres",
      text: "Toque num horário para agendar. Leva cerca de 2 minutos.",
      loading: "Buscando horários na agenda…",
      empty: "Sem horários livres nos próximos dias. Veja outras datas na agenda.",
      error: "Não foi possível ver a agenda agora. Veja os horários na página de agendamento.",
      all: "Ver todos os horários",
      today: "Hoje",
      tomorrow: "Amanhã",
      type: { home: "Em casa", video: "Por vídeo", clinic: clinicEnabled ? "No consultório" : "" },
    },
  },
  services: {
    title: "Como prefere ser atendido?",
    all: "Ver todos os serviços",
    items: [
      {
        id: "em-casa",
        type: "home",
        icon: "home",
        title: "Na sua casa",
        text: "O Dr. Caio vai até você, com a maleta e tempo para conversar. Para quem tem dificuldade de sair de casa ou prefere o conforto do lar.",
        price: `${site.services.home.price} por consulta`,
        cta: "Agendar visita em casa",
      },
      {
        id: "video",
        type: "video",
        icon: "video",
        title: "Por vídeo",
        text: "Pelo celular ou computador. Filhos e cuidadores em outra cidade podem entrar na mesma chamada.",
        price: `${site.services.video.price} por consulta`,
        cta: "Agendar consulta por vídeo",
      },
    ],
  },
  army: {
    title: "Tenente médico do Exército.",
    text: "Formado em Medicina e oficial médico do Exército Brasileiro. Da rotina do quartel às atividades de campo, aprendeu a agir com calma, método e respeito, e é assim que atende você.",
    facts: [
      { icon: "award", text: "Disciplina e protocolo em cada consulta" },
      { icon: "activity", text: "Experiência em urgência e emergência" },
      { icon: "heart", text: "Estágio de aprofundamento em Geriatria" },
    ],
    image: "inicio-exercito",
    gallery: ["inicio-ambulancia", "inicio-campo"],
    cta: "Conhecer a trajetória",
  },
  steps: {
    title: "Agendar leva cerca de 2 minutos.",
    text: "Também dá para agendar para o seu pai ou a sua mãe.",
    items: [
      { title: "Escolha em casa ou por vídeo", text: "O preço aparece antes, sem surpresa." },
      { title: "Toque no dia e no horário", text: "Só aparecem horários realmente livres." },
      { title: "Receba a confirmação", text: "Pelo WhatsApp, no número que você informar." },
    ],
    cta: "Começar agendamento",
  },
  about: {
    title: "Uma consulta para toda a família.",
    text: "Clínico geral, o Dr. Caio atende adultos e idosos: escuta com calma, explica com clareza e acompanha a saúde de cada um, em casa ou por vídeo.",
    cta: "Conhecer o Dr. Caio",
    image: "inicio-conheca",
  },
  contact: {
    title: "Prefere conversar antes de agendar?",
    text: `Tire suas dúvidas pelo WhatsApp ou ligue para ${site.phone}.`,
    whatsapp: "Falar no WhatsApp",
    call: "Ligar agora",
  },
} as const;
