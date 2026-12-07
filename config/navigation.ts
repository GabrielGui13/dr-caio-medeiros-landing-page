/*
 * Rotas e navegação do site. Mude o caminho aqui e todos os links acompanham.
 */
export const routes = {
  home: "/",
  about: "/sobre",
  services: "/servicos",
  contact: "/contato",
  privacy: "/privacidade",
  /** Fluxo de agendamento (etapas 1 a 3 acontecem nesta mesma rota) */
  booking: "/agendar",
  /** Fim do fluxo: Em casa (o médico confirma pelo WhatsApp) */
  bookingReceived: "/agendar/pedido-recebido",
  /** Fim do fluxo: Por vídeo (e No consultório, se ligado) — confirmado na hora */
  bookingConfirmed: "/agendar/consulta-agendada",
} as const;

export type Route = (typeof routes)[keyof typeof routes];

/** Itens do menu principal (cabeçalho e menu do celular) */
export const navLinks = [
  { href: routes.home, label: "Início" },
  { href: routes.about, label: "Sobre" },
  { href: routes.services, label: "Serviços" },
  { href: routes.contact, label: "Contato" },
] as const;

/** Rotas de agendamento: sem WhatsApp flutuante nem barra de ações */
export const isBookingPath = (pathname: string | null) =>
  !!pathname &&
  (pathname === routes.booking || pathname.startsWith(`${routes.booking}/`));
