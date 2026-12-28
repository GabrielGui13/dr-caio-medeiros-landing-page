/*
 * Dados do site em UM só lugar. Tudo aqui é provisório (placeholder):
 * os dados reais do médico substituem este arquivo depois.
 */
export const site = {
  name: "Dr. Caio Medeiros",
  role: "Médico",
  crm: "CRM/UF 00000",
  description:
    "Clínica geral com atendimento humanizado — por vídeo ou na sua casa.",
  phone: "(00) 0000-0000",
  whatsapp: "(00) 00000-0000",
  phoneHref: "tel:+550000000000",
  whatsappHref: "https://wa.me/550000000000",
  email: "contato@exemplo.com.br",
  address: {
    street: "Rua Exemplo, 123 — Centro",
    city: "Cidade/UF",
    zip: "CEP 00000-000",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+Exemplo+123+Centro",
  /** Endereço e horário do consultório no rodapé. Desligado: o foco é clínica geral. */
  showClinicAddress: false,
  clinicHours: [
    { kind: "clock", text: "Consultório: seg. a sex., 8h às 18h" },
    { kind: "clock", text: "Sábado: 8h às 12h" },
  ],
  hours: [{ kind: "home", text: "Domicílio e vídeo: horário combinado" }],
  /** Formas de atendimento exibidas no site (preços provisórios) */
  services: {
    home: { price: "R$ 000", href: "/servicos#em-casa" },
    video: { price: "R$ 000", href: "/servicos#video" },
  },
  year: 2026,
  privacyHref: "/privacidade",
  bookingHref: "/agendar",
  servicesHref: "/servicos",
  aboutHref: "/sobre",
} as const;

export const navLinks = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre" },
  { href: "/servicos", label: "Serviços" },
  { href: "/contato", label: "Contato" },
] as const;

/** Rotas de agendamento: sem WhatsApp flutuante nem barra de ações */
export const isBookingPath = (pathname: string | null) =>
  !!pathname && (pathname === "/agendar" || pathname.startsWith("/agendar/"));
