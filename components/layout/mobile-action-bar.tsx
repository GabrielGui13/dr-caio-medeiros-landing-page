"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { isBookingPath } from "@/config/navigation";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/* Barra fixa no rodapé do celular (< lg). Não aparece em /agendar. */
export function MobileActionBar({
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
    <nav
      aria-label="Ações rápidas"
      className={cn(
        "bg-surface-container-lowest p-4 shadow-ambient pb-[calc(1rem+env(safe-area-inset-bottom))]",
        isStatic ? "relative" : "fixed inset-x-0 bottom-0 z-40 lg:hidden",
      )}
    >
      <div className="mx-auto grid max-w-xl grid-cols-2 gap-3">
        <Button asChild>
          <Link href={site.bookingHref}>
            <Icon name="calendar" />
            Agendar
          </Link>
        </Button>
        <Button asChild variant="whatsapp">
          <a href={whatsappLink()}>
            <Icon name="whatsapp" />
            WhatsApp
          </a>
        </Button>
      </div>
    </nav>
  );
}
