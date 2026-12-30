import { site } from "@/config/site";

import { routes } from "@/config/navigation";

/* Consultório resolvido no build (ver next.config.ts); local para o minificador apagar o ramo desligado */
const clinicEnabled = process.env.NEXT_PUBLIC_FEATURE_CLINIC === "true";

/* Textos do cabeçalho, rodapé, barra de ações, 404 e erro */
export const layoutContent = {
  skipLink: "Pular para o conteúdo",
  header: {
    book: "Agendar consulta",
    menu: "Menu",
    menuTitle: "Menu",
    menuDescription: "Navegação do site",
    navLabel: "Principal",
    mobileNavLabel: "Principal (celular)",
  },
  footer: {
    contact: "Contato",
    hours: "Horário de atendimento",
    address: "Endereço",
    directions: "Como chegar",
    newTab: " (abre em nova aba)",
    privacy: "Política de privacidade",
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    credit: "Site desenvolvido por",
  },
  actionBar: { label: "Ações rápidas", book: "Agendar", whatsapp: "WhatsApp" },
  fab: { label: "Contato rápido", text: "Falar no WhatsApp" },
  notFound: {
    title: "Página não encontrada",
    text: "O endereço que você abriu não existe ou foi trocado. Volte ao início ou fale com a gente.",
    home: "Voltar ao início",
    whatsapp: "Falar no WhatsApp",
  },
  error: {
    title: "Algo deu errado",
    text: "Não foi possível mostrar esta página agora. Tente de novo ou fale com a gente pelo WhatsApp.",
    retry: "Tentar de novo",
    home: "Voltar ao início",
    whatsapp: "Falar no WhatsApp",
  },
  footerDescription: clinicEnabled
    ? "Médico generalista. Consulta sem pressa no consultório, na sua casa ou por vídeo."
    : site.description,
  homeHref: routes.home,
} as const;
