import { routes } from "@/config/navigation";
import { formatPrice, pricing } from "@/config/pricing";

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
    priceRange: `${formatPrice(pricing.video)} a ${formatPrice(pricing.home.feriadoOuMadrugada)}`,
    sameAs: ["https://www.instagram.com/medcaio_/"] as readonly string[],
  },
  description:
    "Médico generalista. Consulta sem pressa por vídeo ou na sua casa, em Ponta Negra, Capim Macio e Nova Parnamirim.",
  /** Só WhatsApp: não há telefone para ligação */
  whatsapp: "(84) 99601-9504",
  /** Só dígitos, com DDI e DDD: usado por whatsappLink() em lib/whatsapp.ts */
  whatsappNumber: "5584996019504",
  email: "medcaiomedeiros@gmail.com",
  instagram: {
    handle: "@medcaio_",
    href: "https://www.instagram.com/medcaio_/",
  },
  /*
   * Consultório: endereço, mapa e horário só aparecem com features.clinic ligado.
   * Os valores ficam atrás de clinicEnabled para não irem no JavaScript do navegador.
   */
  address: clinicEnabled
    ? {
        street: "Rua Exemplo, 123, Centro",
        city: "Cidade/UF",
        zip: "CEP 00000-000",
      }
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
    { kind: "home", text: "Em casa: todos os dias, tarde, noite e madrugada" },
    { kind: "clock", text: "Por vídeo: seg. a sex., à tarde" },
  ],
  /**
   * Valores (vêm de config/pricing.ts). Na visita em casa, `price` é o menor (dia útil à tarde);
   * fim de semana, feriado, noite e madrugada custam mais (tabela em `homeRates`).
   */
  services: {
    home: {
      price: formatPrice(pricing.home.diasUteis),
      from: `A partir de ${formatPrice(pricing.home.diasUteis)}`,
      href: "/servicos#em-casa",
    },
    video: { price: formatPrice(pricing.video), href: "/servicos#video" },
    /** Só aparece com features.clinic ligado */
    clinic: {
      price: "R$ 000",
      href: clinicEnabled ? "/servicos#consultorio" : "",
    },
  },
  /** Tabela da visita em casa, por horário (valores em config/pricing.ts) */
  homeRates: [
    {
      label: "Dias úteis, à tarde (13h às 17h)",
      price: formatPrice(pricing.home.diasUteis),
    },
    {
      label: "Dias úteis, à noite (18h às 23h)",
      price: formatPrice(pricing.home.noturna),
    },
    { label: "Fins de semana", price: formatPrice(pricing.home.fimDeSemana) },
    {
      label: "Feriados ou madrugada (0h às 5h)",
      price: formatPrice(pricing.home.feriadoOuMadrugada),
    },
  ],
  year: 2026,
  /** Crédito do rodapé: quem desenvolveu o site (link para o WhatsApp dele) */
  credits: {
    name: "Gabriel Viana",
    whatsappNumber: "5584999110101",
    message:
      "Olá, Gabriel! Vi o site do Dr. Caio Medeiros e queria conversar sobre um projeto.",
  },
  privacyHref: routes.privacy,
  bookingHref: routes.booking,
  servicesHref: routes.services,
  aboutHref: routes.about,
} as const;
