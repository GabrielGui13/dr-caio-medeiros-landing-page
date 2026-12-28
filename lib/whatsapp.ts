import { site } from "@/config/site";

/**
 * Link de conversa no WhatsApp com o número do médico (config/site.ts).
 * `message` é opcional e vai codificada na URL.
 */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
