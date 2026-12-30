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

/* Consultório resolvido no build (ver next.config.ts); local para o minificador apagar o ramo desligado */
const clinicEnabled = process.env.NEXT_PUBLIC_FEATURE_CLINIC === "true";

/** Parâmetro que pré-seleciona o tipo na etapa 1: /agendar?tipo=em-casa */
export const bookingTypeParam = "tipo";

/** Valor do ?tipo= para cada tipo de atendimento (chaves = BookingType) */
export const bookingTypeSlugs = {
  home: "em-casa",
  video: "video",
  clinic: clinicEnabled ? "consultorio" : "",
} as const;

export type BookingTypeKey = keyof typeof bookingTypeSlugs;

/** Link para o agendamento já com o tipo escolhido (a pessoa ainda pode trocar) */
export const bookingWithType = (type: BookingTypeKey) =>
  `${routes.booking}?${bookingTypeParam}=${bookingTypeSlugs[type]}`;

/** Parâmetros extras do agendamento já preenchido: /agendar?tipo=video&data=2026-12-29&hora=14:00 */
export const bookingParams = { date: "data", time: "hora", cep: "cep" } as const;

/** Link com tipo, dia, hora e CEP já escolhidos (usado em "Próximos horários livres" e "Atende no seu bairro?") */
export function bookingPrefilled(opts: { type: BookingTypeKey; date?: string; time?: string; cep?: string }) {
  const q = new URLSearchParams({ [bookingTypeParam]: bookingTypeSlugs[opts.type] });
  if (opts.date) q.set(bookingParams.date, opts.date);
  if (opts.time) q.set(bookingParams.time, opts.time);
  if (opts.cep) q.set(bookingParams.cep, opts.cep);
  return `${routes.booking}?${q.toString()}`;
}

/** Lê o ?tipo= da URL e devolve o tipo, ou undefined se não reconhecer */
export function bookingTypeFromSlug(slug: string | null): BookingTypeKey | undefined {
  if (!slug) return undefined;
  const entry = Object.entries(bookingTypeSlugs).find(([, s]) => s && s === slug);
  return entry?.[0] as BookingTypeKey | undefined;
}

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
