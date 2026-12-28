import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { site } from "@/config/site";
import { layoutContent } from "@/content/layout";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/*
 * Barra fixa no rodapé do celular (< lg), Figma "Barra de ações / Mobile". Server Component;
 * o BookingShell não a inclui.
 */
export function MobileActionBar({ static: isStatic }: { /** Sem position fixed (showcase) */ static?: boolean }) {
  const c = layoutContent.actionBar;
  return (
    <nav
      aria-label={c.label}
      className={cn(
        "bg-surface-container-lowest p-4 shadow-ambient pb-[calc(1rem+env(safe-area-inset-bottom))]",
        isStatic ? "relative" : "fixed inset-x-0 bottom-0 z-40 lg:hidden",
      )}
    >
      <div className="mx-auto grid max-w-xl grid-cols-2 gap-3">
        <Button asChild>
          <Link href={site.bookingHref}>
            <Icon name="calendar" />
            {c.book}
          </Link>
        </Button>
        <Button asChild variant="whatsapp">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" />
            {c.whatsapp}
          </a>
        </Button>
      </div>
    </nav>
  );
}
