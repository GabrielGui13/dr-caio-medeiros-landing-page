import { site } from "@/config/site";

/* Textos da página inicial (Figma "Desktop / 01 Início"); valores de contato vêm de `site` */
export const homeContent = {
  hero: {
    support: "Médico militar · Clínica geral",
    title: "Cuidado médico atencioso, no tempo que você precisa.",
    subtitle:
      "Consulta sem pressa, com explicações claras e a família por perto — por vídeo ou na sua casa.",
    book: "Agendar consulta",
    whatsapp: "Falar no WhatsApp",
    photo: "retrato profissional do Dr. Caio (jaleco, fundo neutro)",
    crm: site.crm,
    crmNote: "Registro profissional ativo",
  },
  credentials: [
    {
      icon: "award",
      title: "Médico militar",
      text: "Rotina hospitalar com disciplina e protocolo.",
    },
    {
      icon: "heart",
      title: "Estágio em Geriatria",
      text: "Atenção à saúde da pessoa idosa.",
    },
  ],
  services: {
    title: "Escolha como prefere ser atendido",
    text: "Os dois formatos têm a mesma consulta, sem pressa. Muda só onde ela acontece.",
    all: "Ver todos os serviços",
    badge: "Ideal para idosos",
    items: [
      {
        id: "em-casa",
        icon: "home",
        title: "Na sua casa",
        text: "O médico vai até você. Ideal para idosos e para quem tem dificuldade de locomoção.",
        price: `${site.services.home.price} por consulta`,
        cta: "Ver atendimento em casa",
        href: site.services.home.href,
        photo: "Dr. Caio chegando para visita domiciliar, com maleta",
      },
      {
        id: "video",
        icon: "video",
        title: "Por vídeo",
        text: "Consulta pelo celular ou computador. Filhos em outra cidade podem participar da mesma chamada.",
        price: `${site.services.video.price} por consulta`,
        cta: "Ver consulta por vídeo",
        href: site.services.video.href,
        photo: "consulta por vídeo em um tablet",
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
    text: "Médico militar, o Dr. Caio atende como clínico geral: escuta com calma, explica com clareza e acompanha a saúde da família, em casa ou por vídeo.",
    cta: "Conhecer o Dr. Caio",
    photo: "Dr. Caio conversando com paciente e familiar",
  },
  contact: {
    title: "Prefere conversar antes de agendar?",
    text: `Tire suas dúvidas pelo WhatsApp ou ligue para ${site.phone}.`,
    whatsapp: "Falar no WhatsApp",
    call: "Ligar agora",
  },
} as const;
