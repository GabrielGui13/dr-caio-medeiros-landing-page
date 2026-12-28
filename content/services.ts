import { serviceAreaNames } from "@/config/service-area";
import { site } from "@/config/site";
import { byClinic } from "@/lib/features";

/* Textos da página Serviços (Figma "Desktop / 03 Serviços"); valores vêm de `site` */
export const servicesContent = {
  intro: {
    title: "Serviços",
    /* Sem o consultório, o texto fala em duas formas de atendimento */
    text: {
      withClinic: {
        desktop:
          "Três formas de atendimento. Em todas, a consulta é sem pressa, com explicações claras e a família por perto.",
        mobile: "Três formas de atendimento. Em todas, a consulta é sem pressa.",
      },
      withoutClinic: {
        desktop:
          "Duas formas de atendimento. Em ambas, a consulta é sem pressa, com explicações claras e a família por perto.",
        mobile: "Duas formas de atendimento. Em ambas, a consulta é sem pressa.",
      },
    },
  },
  formsLabel: "Formas de atendimento",
  forms: {
    home: {
      id: "em-casa",
      icon: "home",
      image: "servicos-em-casa",
      title: "Atendimento em casa",
      text: {
        desktop:
          "O médico vai até você. Ideal para idosos e para quem tem dificuldade de locomoção, com privacidade e conforto no seu próprio lar.",
        mobile: "O médico vai até você, com privacidade e conforto.",
      },
      /* `short`: única linha do Figma mobile (sem título e descrição) */
      features: [
        {
          title: "Comodidade",
          text: "Sem deslocamento cansativo e sem sala de espera.",
          short: "Sem deslocamento nem sala de espera",
        },
        {
          title: "Segurança",
          text: "Menos exposição a ambientes com outras doenças.",
          short: "Menos exposição a outras doenças",
        },
        {
          title: "Atendimento humanizado",
          text: "No seu ritmo, com a família por perto.",
          short: "A família por perto",
        },
      ],
      price: {
        desktop: `${site.services.home.from} · deslocamento incluso`,
        mobile: `${site.services.home.from} · deslocamento incluso`,
      },
      note: {
        desktop:
          `Atende em ${serviceAreaNames}, também aos fins de semana. Confira o seu CEP na primeira etapa do agendamento.`,
        mobile: `${serviceAreaNames}, também aos fins de semana.`,
      },
      cta: "Agendar visita em casa",
    },
    video: {
      id: "video",
      icon: "video",
      image: "servicos-video",
      title: "Consulta por vídeo",
      text: {
        desktop:
          "Consulta pelo celular ou computador. Você recebe o link do Google Meet por WhatsApp e e-mail. É só tocar nele na hora marcada.",
        mobile: "O link do Google Meet chega no seu WhatsApp e e-mail.",
      },
      features: [
        {
          title: "Sem aplicativo",
          text: "Um toque no link e pronto. Um familiar pode ajudar.",
          short: "Sem aplicativo: um toque no link",
        },
        {
          title: "Privacidade",
          text: "Chamada segura, só entre você, sua família e o médico.",
          short: "Chamada segura e reservada",
        },
        {
          title: "A família participa",
          text: "Filhos em outra cidade podem entrar na mesma chamada.",
          short: "Filhos em outra cidade participam",
        },
      ],
      price: `${site.services.video.price} por consulta`,
      note: {
        desktop: "Receitas e atestados são enviados por mensagem, com assinatura digital.",
        mobile: "Receita enviada com assinatura digital.",
      },
      cta: "Agendar consulta por vídeo",
    },
    /* Só renderizada com features.clinic */
    clinic: {
      id: "consultorio",
      icon: "clinic",
      image: "servicos-consultorio",
      title: "Consulta no consultório",
      text: {
        desktop: "Consultório pensado para acessibilidade, em local de fácil acesso.",
        mobile: "Consultório pensado para acessibilidade.",
      },
      features: [
        { title: "Estacionamento no local", text: "Vaga próxima à entrada." },
        { title: "Acesso sem degraus", text: "Rampa e banheiro adaptado." },
        {
          title: "Sem pressa",
          text: "Horários com intervalo para não haver espera longa.",
          short: "Sem espera longa",
        },
      ],
      price: `${site.services.clinic.price} por consulta`,
      note: `${site.address.street}, ${site.address.city}.`,
      cta: "Agendar no consultório",
    },
  },
  pricing: {
    title: "Valores e pagamento",
    text: "Tudo à vista antes de agendar, para você e sua família decidirem com calma. Pelo site, a agenda mostra as tardes de segunda a sexta e, para a visita em casa, também as de sábado, domingo e feriados, já com o valor de cada dia. Visitas à noite são combinadas pelo WhatsApp.",
    /** Tabela da visita em casa por horário (valores em config/site.ts) */
    homeRates: {
      title: "Visita em casa, por horário",
      caption: "Valor da visita em casa conforme o horário",
      rows: site.homeRates,
    },
    caption: "Valor, duração, pagamento e plano de saúde por forma de atendimento",
    columns: {
      home: "Em casa",
      video: "Por vídeo",
      clinic: "No consultório",
    },
    /* Uma linha por item; `clinic` só entra com features.clinic */
    rows: [
      {
        label: "Valor",
        home: site.services.home.from,
        video: site.services.video.price,
        clinic: site.services.clinic.price,
      },
      {
        label: "Duração",
        home: "Cerca de 60 min",
        video: "Cerca de 40 min",
        clinic: "Cerca de 50 min",
      },
      {
        label: "Pagamento",
        home: "Pix, cartão ou dinheiro no dia",
        video: "Pix ou cartão antes da consulta",
        clinic: "Pix, cartão ou dinheiro",
      },
      {
        label: "Plano de saúde",
        home: "Ainda não atende",
        video: "Ainda não atende",
        clinic: "Ainda não atende",
      },
    ],
  },
  faq: {
    title: "Dúvidas frequentes",
    text: "Não encontrou sua dúvida?",
    /* Trecho em link para o WhatsApp */
    whatsappLink: "Pergunte pelo WhatsApp.",
    items: [
      {
        id: "computador",
        question: "Preciso saber usar computador para a consulta por vídeo?",
        answer:
          "Não. Você recebe um link no WhatsApp; é só tocar nele na hora marcada. Um familiar pode ajudar e participar.",
        /* Versão do Figma mobile */
        answerMobile: "Não. Você recebe um link no WhatsApp; é só tocar nele na hora marcada.",
      },
      {
        id: "bairros",
        question: "Quais bairros o atendimento em casa cobre?",
        answer:
          `Nesta primeira fase, ${serviceAreaNames}, inclusive aos fins de semana. Na primeira etapa do agendamento você digita o CEP e confere na hora.`,
      },
      {
        id: "plano",
        question: "Vocês atendem plano de saúde?",
        answer: "Ainda não. Por enquanto as consultas são particulares.",
      },
      {
        id: "receita",
        question: "Como recebo a receita depois da consulta por vídeo?",
        answer: "Por WhatsApp e e-mail, com assinatura digital válida em farmácias.",
      },
      {
        id: "remarcar",
        question: "Posso remarcar ou cancelar?",
        answer: "Sim, pelo WhatsApp, com pelo menos 24 horas de antecedência.",
      },
    ],
  },
  seo: {
    title: "Serviços",
    description: byClinic(
      "Atendimento em casa, consulta por vídeo ou no consultório com o Dr. Caio Medeiros: valores, formas de pagamento e dúvidas frequentes.",
      "Atendimento em casa ou consulta por vídeo com o Dr. Caio Medeiros: valores, formas de pagamento e dúvidas frequentes.",
    ),
  },
  book: "Agendar consulta",
} as const;
