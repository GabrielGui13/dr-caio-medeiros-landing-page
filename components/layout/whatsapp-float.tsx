"use client";

import { usePathname } from "next/navigation";

import { Icon } from "@/components/ui/icon";
import { isBookingPath } from "@/config/navigation";
import { whatsappLink } from "@/lib/whatsapp";

/* Botão flutuante do WhatsApp (≥ lg), dentro da margem lateral de 96px (91px de largura, right-1 como no Figma). Não aparece em /agendar. */
export function WhatsAppFloat({
  static: isStatic,
  hidden,
}: {
  /** Sem position fixed (showcase) */
  static?: boolean;
  hidden?: boolean;
}) {
  const pathname = usePathname();
  if (hidden ?? (!isStatic && isBookingPath(pathname))) return null;

  return (
    <aside
      aria-label="Contato rápido"
      className={isStatic ? "relative w-fit" : "fixed right-0.5 bottom-8 z-40 hidden lg:block"}
    >
      <a
        href={whatsappLink()}
        className="group flex flex-col items-center gap-1 rounded focus-visible:shadow-[0_0_0_2px_var(--color-surface-container-lowest)]"
      >
        <span className="flex size-16 items-center justify-center rounded-full bg-secondary text-on-secondary shadow-ambient transition-colors group-hover:bg-on-secondary-container">
          <Icon name="whatsapp" className="size-8" aria-hidden="true" />
        </span>
        <span className="rounded border border-white bg-on-secondary-container px-1.5 py-1 text-label-md text-on-secondary shadow-ambient">
          WhatsApp
        </span>
      </a>
    </aside>
  );
}
