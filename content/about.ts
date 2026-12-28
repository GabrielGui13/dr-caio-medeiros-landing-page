import { site } from "@/config/site";

/*
 * Textos da página Sobre (Figma "Desktop / 02 Sobre").
 * Placeholders entre colchetes ([ano], [Instituição]) aguardam os dados reais do médico.
 * Trajetória confirmada: Medicina desde 2020; urgência e emergência no Hospital Maternidade
 * Presidente Café Filho (2024–2025); ACLS na AwakeMed (2025); Exército em 2026 (aspirante a
 * oficial, segundo-tenente em setembro); atendimento próprio a partir de 2027.
 * No celular o Figma usa versões abreviadas de alguns textos: ficam como { desktop, mobile }.
 */
export const aboutContent = {
  seo: {
    title: "Sobre",
    description:
      "A trajetória do Dr. Caio Medeiros, clínico geral: Medicina desde 2020, urgência e emergência no Hospital Café Filho, certificação ACLS e oficial médico do Exército.",
  },
  intro: {
    title: "Calma de plantão, consulta sem pressa.",
    paragraphs: [
      "No pronto atendimento aprendi a decidir rápido. No Exército, a seguir protocolo e a não deixar nenhum detalhe para depois.",
      {
        desktop:
          "Mas foi ouvindo pacientes, principalmente os mais velhos, que entendi o que faz diferença numa consulta: tempo. Por isso atendo em casa e por vídeo, sem pressa, pessoas de todas as idades.",
        mobile:
          "Ouvindo pacientes, entendi o que faz diferença numa consulta: tempo. Por isso atendo em casa e por vídeo, sem pressa.",
      },
    ],
    image: "sobre-retrato",
    crm: site.crm,
    role: site.role,
    cta: "Agendar consulta",
  },
  training: {
    id: "formacao",
    title: "Trajetória",
    intro: "Do primeiro ano de Medicina à consulta na sua casa.",
    items: [
      {
        period: "2020",
        title: "Início da graduação em Medicina",
        place: "[Instituição]",
        text: "O começo da formação médica.",
      },
      {
        period: "[ano]",
        title: "Estágio de aprofundamento em Geriatria",
        place: "[Instituição]",
        text: "Prevenção, memória, quedas e uso seguro de medicamentos na pessoa idosa.",
      },
      {
        period: "2024–2025",
        title: "Estágio em Urgência e Emergência",
        place: "Hospital Maternidade Presidente Café Filho",
        text: "Dois anos no pronto atendimento, onde cada minuto conta e a calma faz parte do tratamento.",
      },
      {
        period: "2025",
        title: "ACLS (Advanced Cardiovascular Life Support)",
        place: "AwakeMed",
        text: "Suporte Avançado de Vida em Cardiologia: o protocolo internacional para atender parada cardíaca, infarto e AVC.",
      },
      {
        period: "2026",
        title: "Oficial médico do Exército Brasileiro",
        place: "[Organização militar]",
        text: "Entrou como aspirante a oficial e, em setembro, foi promovido a segundo-tenente. Rotina de disciplina, protocolo e trabalho em equipe, no quartel e em campo.",
      },
      {
        period: "2027",
        title: "Atendimento em casa e por vídeo",
        place: site.name,
        text: "O começo do atendimento próprio: clínica geral sem pressa, onde o paciente estiver.",
      },
    ],
  },
  /** Fotos da trajetória (arquivos em public/images/sobre, vagas em content/images.ts) */
  gallery: {
    id: "trajetoria",
    title: "No Exército",
    intro: "Da formatura em Medicina ao trabalho da equipe de saúde, no quartel e em campo.",
    items: [
      { image: "sobre-formatura", caption: "Formatura em Medicina" },
      { image: "sobre-cerimonia", caption: "Cerimônia militar, em 2026" },
      { image: "sobre-ambulancia", caption: "Com a equipe, na ambulância do Exército" },
      { image: "sobre-campo", caption: "Equipe de saúde em atividade de campo" },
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
