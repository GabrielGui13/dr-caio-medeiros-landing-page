/*
 * Rotas e navegação do site. Mude o caminho aqui e todos os links acompanham.
 */
export const routes = {
  home: "/",
  about: "/sobre",
  services: "/servicos",
  contact: "/contato",
  privacy: "/privacidade",
  /** Fluxo de agendamento: uma rota por etapa */
  booking: "/agendar",
  bookingSchedule: "/agendar/horario",
  bookingDetails: "/agendar/dados",
  /** Fim do fluxo: "Pedido recebido" (em casa) ou "Consulta agendada" (vídeo), conforme o tipo */
  bookingConfirmation: "/agendar/confirmacao",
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

/** O item do menu `href` é o da página atual? (Início só na raiz; os demais incluem subrotas) */
export const isActivePath = (href: string, pathname: string | null) =>
  !!pathname &&
  (href === routes.home
    ? pathname === routes.home
    : pathname === href || pathname.startsWith(`${href}/`));
