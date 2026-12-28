import { routes } from "@/config/navigation";

/* Consultório resolvido no build (ver next.config.ts); local para o minificador apagar o ramo desligado */
const clinicEnabled = process.env.NEXT_PUBLIC_FEATURE_CLINIC === "true";

/*
 * Dados do site em UM só lugar (contato, registro, valores).
 * Textos de cada página ficam em content/*.ts; flags em config/features.ts.
 */
export const site = {
  name: "Dr. Caio Medeiros",
  role: "Médico Generalista",
  crm: "CRM/RN 14.643",
  /** Busca pública do CREMERN (não aceita o número pela URL: a pessoa digita 14643) */
  crmHref: "https://cremern.org.br/busca-medicos",
  /** Endereço público do site (metadata, sitemap, JSON-LD); defina NEXT_PUBLIC_SITE_URL em produção */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.exemplo.com.br",
  locale: "pt-BR",
  specialty: "Clínica geral",
  /** Região do atendimento em casa (os CEPs de cada bairro ficam em config/service-area.ts) */
  serviceArea: {
    label: "Ponta Negra, Capim Macio e Nova Parnamirim",
    cities: ["Natal", "Parnamirim"],
  },
  /** Dados para JSON-LD (schema.org/Physician); provisório */
  schema: {
    type: "Physician",
    medicalSpecialty: "GeneralPractice",
    priceRange: "R$ 100 a R$ 400",
    sameAs: ["https://www.instagram.com/medcaio_/"] as readonly string[],
  },
  description:
    "Médico generalista. Consulta sem pressa por vídeo ou na sua casa, em Ponta Negra, Capim Macio e Nova Parnamirim.",
  /** Só WhatsApp: não há telefone para ligação */
  whatsapp: "(84) 99601-9504",
  /** Só dígitos, com DDI e DDD: usado por whatsappLink() em lib/whatsapp.ts */
  whatsappNumber: "5584996019504",
  email: "medcaiomedeiros@gmail.com",
  instagram: { handle: "@medcaio_", href: "https://www.instagram.com/medcaio_/" },
  /*
   * Consultório: endereço, mapa e horário só aparecem com features.clinic ligado.
   * Os valores ficam atrás de clinicEnabled para não irem no JavaScript do navegador.
   */
  address: clinicEnabled
    ? { street: "Rua Exemplo, 123, Centro", city: "Cidade/UF", zip: "CEP 00000-000" }
    : { street: "", city: "", zip: "" },
  mapsUrl: clinicEnabled
    ? "https://www.google.com/maps/search/?api=1&query=Rua+Exemplo+123+Centro"
    : "",
  clinicHours: clinicEnabled
    ? [
        { kind: "clock", text: "Consultório: seg. a sex., 8h às 18h" },
        { kind: "clock", text: "Sábado: 8h às 12h" },
      ]
    : [],
  hours: [
    { kind: "home", text: "Em casa e por vídeo: seg. a sex., à tarde" },
    { kind: "home", text: "Fins de semana: visita em casa, pelo WhatsApp" },
    { kind: "clock", text: "Noites e feriados: pelo WhatsApp" },
  ],
  /**
   * Valores. `price` é o da consulta agendada pelo site (a agenda online só tem as tardes de dias úteis);
   * fins de semana, noites e feriados são combinados pelo WhatsApp (tabela em `homeRates`).
   */
  services: {
    home: { price: "R$ 250", from: "A partir de R$ 250", href: "/servicos#em-casa" },
    video: { price: "R$ 100", href: "/servicos#video" },
    /** Só aparece com features.clinic ligado */
    clinic: { price: "R$ 000", href: clinicEnabled ? "/servicos#consultorio" : "" },
  },
  /** Tabela da visita em casa, por horário */
  homeRates: [
    { label: "Dias úteis, à tarde", price: "R$ 250" },
    { label: "Noturna", price: "R$ 300" },
    { label: "Fins de semana", price: "R$ 350" },
    { label: "Feriados ou madrugada", price: "R$ 400" },
  ],
  year: 2026,
  privacyHref: routes.privacy,
  bookingHref: routes.booking,
  servicesHref: routes.services,
  aboutHref: routes.about,
} as const;
