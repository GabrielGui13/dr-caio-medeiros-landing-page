import { site } from "@/config/site";

/** Mensagem que já vem escrita quando a pessoa abre o WhatsApp pelo site */
export const whatsappDefaultMessage =
  "Olá, Dr. Caio! Encontrei seu site e queria tirar algumas dúvidas sobre a consulta.";

/**
 * Link de conversa no WhatsApp com o número do médico (config/site.ts), já com uma mensagem.
 * Abra sempre em nova aba (target="_blank"), para o site continuar aberto.
 */
export function whatsappLink(message: string = whatsappDefaultMessage): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
