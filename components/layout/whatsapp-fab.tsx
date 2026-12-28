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
          {layoutContent.fab.text}
        </span>
      </a>
    </aside>
  );
}
