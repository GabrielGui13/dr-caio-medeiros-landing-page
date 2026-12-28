import { site } from "@/config/site";

/* Textos da página inicial (Figma "Desktop / 01 Início"); valores de contato vêm de `site` */
export const homeContent = {
  hero: {
    support: "Tenente médico do Exército · Clínica geral",
    title: "Cuidado médico atencioso, no tempo que você precisa.",
    /* Textos com versão curta para o celular (Figma mobile) */
    subtitle: {
      desktop:
        "Consulta sem pressa, com explicações claras e a família por perto — por vídeo ou na sua casa.",
      mobile: "Consulta sem pressa, com a família por perto — por vídeo ou na sua casa.",
    },
    book: "Agendar consulta",
    whatsapp: "Falar no WhatsApp",
    crm: site.crm,
    crmNote: "Registro profissional ativo",
  },
  credentials: [
    {
      icon: "award",
      title: "Tenente do Exército",
      text: "Médico militar, com disciplina e protocolo.",
    },
    {
      icon: "stethoscope",
      title: "Clínica geral",
      text: "Atendimento para todas as idades.",
    },
    {
      icon: "heart",
      title: "Estágio em Geriatria",
      text: "Atenção à saúde da pessoa idosa.",
    },
  ],
  services: {
    title: "Escolha como prefere ser atendido",
    text: {
      desktop: "Os dois formatos têm a mesma consulta, sem pressa. Muda só onde ela acontece.",
      mobile: "A mesma consulta, sem pressa. Muda só onde ela acontece.",
    },
    all: "Ver todos os serviços",
    badge: "Ideal para idosos",
    items: [
      {
        id: "em-casa",
        icon: "home",
        title: "Na sua casa",
        text: {
          desktop:
            "O médico vai até você. Ideal para idosos e para quem tem dificuldade de locomoção.",
          mobile: "O médico vai até você. Ideal para quem tem dificuldade de locomoção.",
        },
        price: `${site.services.home.price} por consulta`,
        cta: "Ver atendimento em casa",
        href: site.services.home.href,
        image: "inicio-em-casa",
      },
      {
        id: "video",
        icon: "video",
        title: "Por vídeo",
        text: {
          desktop:
            "Consulta pelo celular ou computador. Filhos em outra cidade podem participar da mesma chamada.",
          mobile: "Pelo celular. Filhos em outra cidade podem participar.",
        },
        price: `${site.services.video.price} por consulta`,
        cta: "Ver consulta por vídeo",
        href: site.services.video.href,
        image: "inicio-video",
      },
    ],
  },
  steps: {
    title: "Agendar leva cerca de 2 minutos",
    items: [
      { title: "Escolha o tipo", text: "Em casa ou por vídeo — com o preço à vista." },
      {
        title: "Escolha dia e horário",
        text: "Os horários livres aparecem em botões grandes.",
      },
      { title: "Receba a confirmação", text: "Pelo WhatsApp e por e-mail." },
    ],
    cta: "Começar agendamento",
  },
  about: {
    title: "Clínica médica com rigor e atenção a cada pessoa.",
    text: "Tenente médico do Exército, o Dr. Caio atende como clínico geral: escuta com calma, explica com clareza e acompanha a saúde de toda a família, em casa ou por vídeo.",
    cta: "Conhecer o Dr. Caio",
    image: "inicio-conheca",
  },
  contact: {
    title: "Prefere conversar antes de agendar?",
    text: {
      desktop: `Tire suas dúvidas pelo WhatsApp ou ligue para ${site.phone}.`,
      mobile: `Tire dúvidas pelo WhatsApp ou ligue para ${site.phone}.`,
    },
    whatsapp: "Falar no WhatsApp",
    call: "Ligar agora",
  },
} as const;
