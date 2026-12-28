import { routes } from "@/config/navigation";

/* Consultório resolvido no build (ver next.config.ts); local para o minificador apagar o ramo desligado */
const clinicEnabled = process.env.NEXT_PUBLIC_FEATURE_CLINIC === "true";

/*
 * Dados do site em UM só lugar. Tudo aqui é provisório (placeholder):
 * os dados reais do médico substituem este arquivo depois.
 * Textos de cada página ficam em content/*.ts; flags em config/features.ts.
 */
export const site = {
  name: "Dr. Caio Medeiros",
  role: "Médico",
  crm: "CRM/UF 00000",
  /** Endereço público do site (metadata, sitemap, JSON-LD); defina NEXT_PUBLIC_SITE_URL em produção */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.exemplo.com.br",
  locale: "pt-BR",
  specialty: "Clínica geral",
  /** Região do atendimento em casa (provisório) */
  serviceArea: {
    label: "Cidade/UF e região",
    cities: ["Cidade/UF"],
  },
  /** Dados para JSON-LD (schema.org/Physician); provisório */
  schema: {
    type: "Physician",
    medicalSpecialty: "GeneralPractice",
    priceRange: "R$ 000",
    sameAs: [] as readonly string[],
  },
  description:
    "Clínica geral com atendimento humanizado — por vídeo ou na sua casa.",
  phone: "(00) 0000-0000",
  whatsapp: "(00) 00000-0000",
  phoneHref: "tel:+550000000000",
  /** Só dígitos, com DDI e DDD: usado por whatsappLink() em lib/whatsapp.ts */
  whatsappNumber: "550000000000",
  email: "contato@exemplo.com.br",
  /*
   * Consultório: endereço, mapa e horário só aparecem com features.clinic ligado.
   * Os valores ficam atrás de clinicEnabled para não irem no JavaScript do navegador.
   */
  address: clinicEnabled
    ? { street: "Rua Exemplo, 123 — Centro", city: "Cidade/UF", zip: "CEP 00000-000" }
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
  hours: [{ kind: "home", text: "Domicílio e vídeo: horário combinado" }],
  /** Formas de atendimento exibidas no site (preços provisórios) */
  services: {
    home: { price: "R$ 000", href: "/servicos#em-casa" },
    video: { price: "R$ 000", href: "/servicos#video" },
    /** Só aparece com features.clinic ligado */
    clinic: { price: "R$ 000", href: clinicEnabled ? "/servicos#consultorio" : "" },
  },
  year: 2026,
  privacyHref: routes.privacy,
  bookingHref: routes.booking,
  servicesHref: routes.services,
  aboutHref: routes.about,
} as const;
