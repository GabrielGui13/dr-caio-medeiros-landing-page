import { Icon } from "@/components/ui/icon";
import { layoutContent } from "@/content/layout";
import { whatsappLink } from "@/lib/whatsapp";

/*
 * Botão flutuante do WhatsApp (Figma "WhatsApp flutuante"): só ≥ lg, dentro da margem lateral
 * de 96px. Server Component; quem não deve mostrá-lo (BookingShell) simplesmente não o inclui.
 */
export function WhatsAppFab({ static: isStatic }: { /** Sem position fixed (showcase) */ static?: boolean }) {
  return (
    <aside
      aria-label={layoutContent.fab.label}
      className={isStatic ? "relative w-fit" : "fixed right-6 bottom-8 z-40 hidden lg:block"}
    >
      {/* Só o ícone; o nome fica para leitores de tela */}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex rounded-full focus-visible:shadow-[0_0_0_2px_var(--color-surface-container-lowest)]"
      >
        <span className="flex size-16 items-center justify-center rounded-full bg-secondary text-on-secondary shadow-ambient transition-colors group-hover:bg-on-secondary-container">
          <Icon name="whatsapp" className="size-8" aria-hidden="true" />
        </span>
        <span className="sr-only">{layoutContent.fab.text} (abre em nova aba)</span>
      </a>
    </aside>
  );
}
