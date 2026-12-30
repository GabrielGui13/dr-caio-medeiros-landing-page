import { site } from "@/config/site";
import { features } from "@/config/features";

import type { BookingType } from "@/features/booking/types";

/* Consultório resolvido no build (ver next.config.ts); local para o minificador apagar o ramo desligado */
const clinicEnabled = process.env.NEXT_PUBLIC_FEATURE_CLINIC === "true";

/*
 * Textos do fluxo de agendamento (exatos do Figma). Onde o texto muda com o consultório,
 * há as duas versões e `clinicEnabled` escolhe (direto aqui, para o minificador apagar o texto
 * do consultório do JavaScript); com a flag desligada nenhuma menção aparece.
 * `{ desktop, mobile }`: o Figma tem uma versão mais curta para o celular.
 */

export const bookingContent = {
  seo: {
    type: { title: "Agendar consulta", description: "Escolha como quer ser atendido: na sua casa ou por vídeo." },
    schedule: { title: "Agendar: dia e horário", description: "Escolha o dia e o horário da consulta." },
    details: { title: "Agendar: seus dados", description: "Informe os dados de quem será atendido." },
    confirmation: { title: "Agendamento enviado", description: "Resumo do seu agendamento." },
  },

  aside: {
    title: "Agende sua consulta",
    intro: "Leva cerca de 2 minutos. Você pode voltar e mudar qualquer escolha.",
    help: {
      question: "Prefere agendar por mensagem?",
      questionAfter: "Precisa remarcar ou tem dúvidas?",
      /** Consulta já confirmada (Figma mobile) */
      questionConfirmed: "Precisa remarcar?",
      link: "Falar pelo WhatsApp",
      /** Mensagem pronta do WhatsApp */
      message: "Olá! Gostaria de agendar uma consulta.",
      messageAfter: "Olá! Preciso remarcar ou tenho uma dúvida sobre a minha consulta.",
    },
  },

  steps: {
    label: "Etapas do agendamento",
    type: { title: "1. Tipo de atendimento" },
    schedule: { title: "2. Dia e horário" },
    details: { title: "3. Seus dados" },
    confirmation: { title: "Confirmação", titlePending: "Confirmação do médico" },
    status: { done: "Concluído", current: "Você está aqui", upcoming: "A seguir", waiting: "Aguardando o médico" },
  },

  progress: {
    type: { desktop: "Etapa 1 de 3 · Tipo de atendimento", mobile: "Etapa 1 de 3 · Tipo" },
    schedule: { desktop: "Etapa 2 de 3 · Dia e horário", mobile: "Etapa 2 de 3 · Dia e horário" },
    details: { desktop: "Etapa 3 de 3 · Seus dados", mobile: "Etapa 3 de 3 · Seus dados" },
  },

  actions: { back: "Voltar", next: "Continuar", change: "Alterar" },

  /* ---------- Etapa 1 ---------- */
  type: {
    title: "Como você quer ser atendido?",
    legend: "Como você quer ser atendido?",
    options: {
      home: {
        title: "Na sua casa",
        description: {
          desktop: "O médico vai até o seu endereço.",
          mobile: "O médico vai até você.",
        },
        /** O valor muda com o dia e a hora: o exato aparece na etapa 2 */
        price: site.services.home.from,
      },
      video: {
        title: "Por vídeo",
        description: {
          desktop: "Link do Google Meet pelo WhatsApp e e-mail.",
          mobile: "Link pelo WhatsApp e e-mail.",
        },
        price: site.services.video.price,
      },
      /** Só existe com features.clinic */
      clinic: {
        title: clinicEnabled ? "No consultório" : "",
        description: {
          desktop: clinicEnabled ? `${site.address.street}. Com estacionamento.` : "",
          mobile: clinicEnabled ? `${site.address.street}.` : "",
        },
        price: site.services.clinic.price,
      },
    },
    coverage: {
      title: "Confira se atendemos o seu endereço",
      label: "CEP",
      placeholder: "Ex.: 59090-000",
      verify: "Verificar",
      verifying: "Verificando",
      covered: (area: string) => ({
        desktop: `Sim, o Dr. Caio atende em ${area}. O deslocamento já está incluso no valor.`,
        mobile: `Sim, atende em ${area}. Deslocamento incluso.`,
      }),
      outside: clinicEnabled
        ? "Ainda não atendemos esse endereço em casa. Você pode agendar uma consulta por vídeo ou no consultório."
        : "Ainda não atendemos esse endereço em casa. Você pode agendar uma consulta por vídeo.",
      pending: "Verifique o endereço para continuar.",
    },
    payment: {
      home: { desktop: "Pagamento no dia da consulta: Pix, cartão ou dinheiro.", mobile: "Pagamento no dia: Pix, cartão ou dinheiro." },
    },
  },

  /* ---------- Etapa 2 ---------- */
  schedule: {
    title: "Escolha o dia",
    previous: "Anterior",
    next: "Próximo",
    monthNavLabel: "Mês do calendário",
    legend: "Dias riscados não têm horário livre. Dias que já passaram aparecem em cinza.",
    today: "hoje",
    slotsTitle: (date: string) => `Horários para ${date}`,
    slotsTitleMobile: (date: string) => `Horários para ${date}`,
    dawn: "Madrugada",
    /** A madrugada do dia 12 é a noite do dia 11 para o 12: o título diz isso */
    dawnOf: (from: string, to: string) => `Madrugada de ${from} para ${to}`,
    morning: "Manhã",
    afternoon: "Tarde",
    night: "Noite",
    /** Visita em casa: o valor do período vai no título ("Noite · R$ 300") */
    periodPrice: (title: string, price: string) => `${title} · ${price}`,
    busy: "ocupado",
    noSlots: "Esse dia não tem horário livre. Escolha outro dia.",
    pickDay: "Escolha um dia para ver os horários.",
    loadError: "Não foi possível carregar a agenda.",
    retry: "Tentar de novo",
    announce: (date: string) => `Horários para ${date}`,
    needTime: "Escolha um dia e um horário para continuar.",
    /** Mostrador do valor da visita em casa (muda com o dia e a hora) */
    price: {
      label: "Valor da visita",
      start: (from: string) => `${from}. O valor muda com o dia e o horário.`,
      day: (value: string, reason: string) => `${value} neste dia (${reason.toLowerCase()}). Escolha o horário.`,
      slot: (reason: string) => `${reason} · deslocamento incluso`,
      table: "Ver a tabela de valores",
    },
  },

  /* ---------- Etapa 3 ---------- */
  details: {
    title: "Seus dados",
    summaryLabel: "Resumo da sua escolha",
    /** Horário ocupado: trocar sem sair da etapa */
    alternatives: {
      title: "Escolha outro horário",
      checking: "Conferindo se o horário continua livre…",
      gone: "Esse horário não está mais livre. Escolha outro logo abaixo: os seus dados continuam preenchidos.",
      none: "Não há outro horário livre nos próximos dias. Fale pelo WhatsApp que o Dr. Caio encaixa você.",
      pick: (date: string, time: string, price: string) => `${date} às ${time} · ${price}`,
      more: "Ver o calendário completo",
      changed: (date: string, time: string) => `Horário trocado para ${date} às ${time}. Confira e envie de novo.`,
    },
    who: {
      legend: "Quem vai ser atendido?",
      self: "Eu mesmo(a)",
      other: "Um familiar ou outra pessoa",
    },
    sections: {
      requester: "Quem está agendando",
      patient: "Quem será atendido",
      notify: { desktop: "Quem recebe as mensagens no WhatsApp?", mobile: "Quem recebe as mensagens?" },
    },
    fields: {
      name: { label: "Nome completo", placeholder: "Como está no seu documento" },
      patientName: { label: "Nome completo do paciente", placeholder: "Como está no documento do paciente" },
      birthDate: { label: "Data de nascimento", placeholder: "dd/mm/aaaa", hint: "Digite só os números." },
      phone: { label: "Celular com WhatsApp", placeholder: "(00) 00000-0000", hint: "Enviaremos a confirmação para este número." },
      email: { label: "E-mail", placeholder: "nome@exemplo.com" },
      /** Por vídeo o e-mail é obrigatório: o convite do Google Agenda chega nele */
      emailVideo: { label: "E-mail", hint: "O convite com o link da chamada chega neste e-mail." },
      requesterEmail: { label: "Seu e-mail", placeholder: "nome@exemplo.com" },
      address: { label: "Endereço completo", placeholder: "Rua, número e complemento" },
      reason: {
        label: "Motivo da consulta",
        placeholder: "Conte em poucas palavras como podemos ajudar.",
        hint: "Informação de saúde: usada somente para o seu atendimento.",
        hintOther: "Informação de saúde: usada somente para o atendimento.",
      },
      requesterName: { label: "Seu nome", placeholder: "Seu nome completo" },
      relationship: { label: "Parentesco", placeholder: "Ex.: filha" },
      requesterPhone: { label: "Seu celular com WhatsApp", placeholder: "(00) 00000-0000" },
      patientPhone: { label: "Celular do paciente com WhatsApp", placeholder: "(00) 00000-0000" },
    },
    /** "Bairro Centro, verificado na etapa 1." */
    addressHint: (area: string) => `Bairro ${area}, verificado na etapa 1.`,
    notify: {
      requester: (name: string) => `Eu, ${name} (quem está agendando)`,
      requesterFallback: "Eu (quem está agendando)",
      patient: "O paciente (pedimos o celular dele)",
      both: "Os dois",
    },
    consents: {
      health: "Autorizo o uso das informações de saúde que escrevi acima somente para o meu atendimento.",
      healthOther: "Autorizo o uso das informações de saúde que escrevi acima somente para o atendimento.",
      privacyBefore: "Li e concordo com a ",
      privacyLink: "Política de Privacidade",
      privacyAfter: ".",
      reminder: "Quero receber um lembrete no WhatsApp 1 dia antes (opcional).",
    },
    submit: { home: "Enviar pedido de visita", confirm: "Confirmar agendamento", pending: "Enviando" },
    footnote: {
      desktop: "Para continuar, preencha nome, data de nascimento, celular e endereço, e aceite a Política de Privacidade.",
      mobile: "Para continuar, preencha os campos obrigatórios e aceite a Política de Privacidade.",
    },
    footnoteOther: "Para continuar, preencha os dados de quem agenda e do paciente, o endereço, e aceite a Política de Privacidade.",
    submitError: "Não foi possível enviar agora.",
  },

  /* ---------- Confirmação ---------- */
  confirmation: {
    pending: {
      title: "Pedido recebido!",
      /** O prazo entre colchetes está assim no Figma: o médico define o valor real */
      description: {
        desktop: "O Dr. Caio confirma a visita pelo WhatsApp em até [2 horas úteis]. O horário fica reservado para você até lá.",
        mobile: "O Dr. Caio confirma a visita pelo WhatsApp em até [2 horas úteis]. O horário fica reservado até lá.",
      },
      timeline: {
        label: "Andamento do pedido",
        sent: { title: "Pedido enviado", note: (clock: string) => `Hoje, ${clock}` },
        review: { title: "Confirmação do médico", note: "Aguardando" },
        visit: { title: "Visita", note: (date: string, time: string) => `${date} · ${time}` },
      },
      notice: "Se não for possível atender nesse horário, o Dr. Caio sugere outro pelo WhatsApp. Para cancelar, avise com 24 horas de antecedência.",
      aside: "Aguardando o médico",
    },
    confirmed: {
      title: "Consulta agendada!",
      /** Com o link criado na hora (Google Meet) */
      descriptionVideo: "Guarde o link do Google Meet abaixo. No dia, é só tocar nele na hora marcada.",
      /** Se o Google não conseguiu criar a sala: o médico envia o link manualmente */
      descriptionVideoNoLink: "O Dr. Caio envia o link do Google Meet pelo WhatsApp antes da consulta.",
      descriptionClinic: clinicEnabled ? `Esperamos você no consultório, no endereço ${site.address.street}.` : "",
    },
    rows: {
      type: "Atendimento",
      /** Só no celular: data e horário numa linha */
      dateTime: "Data e horário",
      /** Só no celular: valor e pagamento numa linha */
      pricePayment: "Valor e pagamento",
      date: "Data",
      time: "Horário",
      address: "Endereço",
      link: "Link da chamada",
      place: "Local",
      patient: "Paciente",
      price: "Valor",
      payment: "Pagamento",
    },
    values: {
      type: { home: "Na sua casa", video: "Por vídeo (Google Meet)", clinic: clinicEnabled ? "No consultório" : "" } satisfies Record<BookingType, string>,
      /** "09:00 (chegada entre 09:00 e 09:15)" */
      homeTime: (start: string, end: string) => `${start} (chegada entre ${start} e ${end})`,
      /** Sem link na hora: o médico envia */
      link: "Enviado pelo WhatsApp antes da consulta",
      /** Rótulo acessível do link da chamada (abre em nova aba) */
      linkOpens: "(abre em nova aba)",
      patientBy: (patient: string, requester: string, relationship: string) =>
        `${patient} (agendado por ${requester}, ${relationship.toLowerCase()})`,
      /** Valor calculado pelo dia e horário (features/booking/pricing.ts) */
      price: {
        home: (price: string) => `${price}, deslocamento incluso`,
        video: (price: string) => price,
        clinic: (price: string) => price,
      } satisfies Record<BookingType, (price: string) => string>,
      /** Versão do celular: valor e pagamento juntos */
      pricePayment: {
        home: (price: string) => `${price} · Pix, cartão ou dinheiro no dia`,
        video: (price: string) => `${price} · Pix ou cartão pelo link enviado`,
        clinic: (price: string) => `${price} · Pix, cartão ou dinheiro`,
      } satisfies Record<BookingType, (price: string) => string>,
      payment: {
        home: "No dia: Pix, cartão ou dinheiro",
        video: "Pix ou cartão, pelo link enviado no WhatsApp",
        clinic: "No dia: Pix, cartão ou dinheiro",
      } satisfies Record<BookingType, string>,
      place: site.address.street,
    },
    prepare: {
      title: "O que separar para a consulta",
      home: [
        { icon: "file", text: "Exames dos últimos 12 meses" },
        { icon: "pill", text: { desktop: "Os remédios em uso (as caixas ou uma lista)", mobile: "Os remédios em uso (caixas ou lista)" } },
        { icon: "user", text: { desktop: "Documento com foto e cartão do plano, se tiver", mobile: "Documento e cartão do plano, se tiver" } },
        { icon: "users", text: { desktop: "Se possível, um familiar ou cuidador por perto", mobile: "Um familiar por perto, se possível" } },
      ],
      video: [
        { icon: "phone", text: { desktop: "Celular ou computador carregado, com som ligado", mobile: "Celular carregado, com som ligado" } },
        { icon: "heart", text: { desktop: "Um lugar calmo e bem iluminado", mobile: "Um lugar calmo e iluminado" } },
        { icon: "file", text: "Exames recentes à mão" },
        { icon: "pill", text: "Os remédios em uso (as caixas ou uma lista)" },
      ],
      clinic: [
        { icon: "file", text: "Exames dos últimos 12 meses" },
        { icon: "pill", text: "Os remédios em uso (as caixas ou uma lista)" },
        { icon: "user", text: "Documento com foto e cartão do plano, se tiver" },
        { icon: "users", text: "Se possível, venha com um familiar ou cuidador" },
      ],
    } as const,
    actions: { home: "Voltar ao início", whatsapp: "Falar no WhatsApp", calendar: "Adicionar à minha agenda" },
    whatsappMessage: "Olá! Fiz um agendamento pelo site e gostaria de falar sobre ele.",
    calendarTitle: "Consulta com o Dr. Caio Medeiros",
  },

  loading: "Carregando o agendamento",
} as const;

/** Tipos de atendimento exibidos, na ordem do Figma (consultório só com a flag) */
export const bookingTypes: readonly BookingType[] = features.clinic
  ? ["home", "video", "clinic"]
  : ["home", "video"];

export const bookingTypeIcons = { home: "home", video: "video", clinic: "clinic" } as const;
