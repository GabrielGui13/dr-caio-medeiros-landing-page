import { site } from "@/config/site";

/*
 * Textos da página Sobre (Figma "Desktop / 02 Sobre").
 * Placeholders entre colchetes ([ano], [Instituição]) aguardam os dados reais do médico.
 * No celular o Figma usa versões abreviadas de alguns textos: ficam como { desktop, mobile }.
 */
export const aboutContent = {
  seo: {
    title: "Sobre",
    description:
      "Conheça o Dr. Caio Medeiros: médico militar e clínico geral, com estágios em Geriatria e atenção especial ao envelhecimento ativo e digno.",
  },
  intro: {
    title: "Medicina que une rigor e humanidade.",
    paragraphs: [
      "Como médico militar, aprendi que cada detalhe importa: disciplina, precisão e compromisso com a vida.",
      {
        desktop:
          "Nos estágios de aprofundamento em Geriatria e em Urgência e Emergência, entendi que, além do diagnóstico, o paciente precisa ser ouvido. Hoje atendo como clínico geral, com atenção especial ao envelhecimento ativo e digno.",
        mobile:
          "Nos estágios em Geriatria e em Urgência e Emergência, entendi que o paciente precisa ser ouvido. Hoje atendo como clínico geral, com atenção especial ao envelhecimento ativo e digno.",
      },
    ],
    image: "sobre-retrato",
    crm: site.crm,
    role: site.role,
    cta: "Agendar consulta",
  },
  training: {
    id: "formacao",
    title: "Formação e experiência",
    intro: "Uma trajetória em cenários que exigem precisão.",
    items: [
      {
        period: "[ano]",
        title: "Graduação em Medicina",
        place: "[Instituição]",
        text: "Formação médica completa.",
      },
      {
        period: "[ano]",
        title: "Medicina militar",
        place: "[Organização militar]",
        text: "Atuação em hospitais militares, com rotina de disciplina, protocolo e trabalho em equipe.",
      },
      {
        period: "[ano]",
        title: "Estágio de aprofundamento em Geriatria",
        place: "[Instituição]",
        text: "Prevenção, memória, quedas e uso seguro de medicamentos na pessoa idosa.",
      },
      {
        period: "[ano]",
        title: "Estágio em Urgência e Emergência",
        place: "[Instituição]",
        text: "Preparo para agir com calma e clareza nos momentos mais críticos.",
      },
    ],
  },
  quote: {
    text: "A medicina militar me ensinou a cuidar do corpo; a geriatria me ensinou a cuidar da alma.",
    cite: `— ${site.name}`,
  },
  consultation: {
    id: "consulta",
    title: "Como é a consulta",
    intro: "O que você pode esperar em qualquer formato de atendimento.",
    items: [
      {
        term: "Tempo para ouvir",
        description: {
          desktop: "Consulta sem pressa, focada na sua história de vida e na sua rotina.",
          mobile: "Consulta sem pressa, focada na sua história.",
        },
      },
      {
        term: "Explicação clara",
        description: {
          desktop:
            "Sem termos difíceis. Você sai sabendo o que fazer e por quê, com as orientações por escrito.",
          mobile: "Você sai sabendo o que fazer e por quê.",
        },
      },
      {
        term: "Família junto",
        description: {
          desktop: "Filhos e cuidadores podem participar, inclusive por vídeo de outra cidade.",
          mobile: "Filhos e cuidadores podem participar.",
        },
      },
    ],
  },
  cta: {
    title: "Um cuidado sob medida para você e sua família.",
    services: "Ver serviços",
    book: "Agendar consulta",
  },
} as const;
