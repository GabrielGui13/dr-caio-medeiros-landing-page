import Link from "next/link";

import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { HeaderNav } from "./header-nav";
import { MobileMenu } from "./mobile-menu";

type HeaderProps = {
  /** "agendamento": menu sem item ativo e indicador sob o botão Agendar (BookingShell) */
  variant?: "site" | "booking";
  /** Força um layout (showcase); padrão: responsivo por breakpoint */
  layout?: "responsive" | "desktop" | "mobile";
  /** Caminho considerado ativo; padrão: o da URL */
  currentPath?: string;
  /** Sem sticky (showcase) */
  static?: boolean;
};

function Wordmark() {
  return (
    <Link href="/" className="flex flex-col gap-1 rounded">
      <span className="text-headline-md text-primary">{site.name}</span>
      <span className="text-body-sm text-on-surface-variant">
        {site.role} · {site.crm}
      </span>
    </Link>
  );
}

/* Cabeçalho (Figma "Header / Desktop" e "Header / Mobile"). Server Component; só o menu lê a URL. */
export function Header({
  variant = "site",
  layout = "responsive",
  currentPath,
  static: isStatic,
}: HeaderProps) {
  const booking = variant === "booking" ? true : undefined;
  const showDesktop =
    layout === "desktop" ? "flex" : layout === "mobile" ? "hidden" : "hidden lg:flex";
  const showMobile =
    layout === "mobile" ? "flex" : layout === "desktop" ? "hidden" : "flex lg:hidden";

  return (
    <header
      className={cn(
        "z-40 border-b border-border bg-surface-container-lowest",
        isStatic ? "relative" : "sticky top-0",
      )}
    >
      <div
        className={cn(
          "mx-auto h-[103px] max-w-[1440px] items-center justify-between px-8 xl:px-24",
          showDesktop,
        )}
      >
        <Wordmark />
        <HeaderNav currentPath={currentPath} booking={booking} className="flex" />
      </div>
      <div
        className={cn("h-[93px] items-center justify-between px-4", showMobile)}
      >
        <Wordmark />
        <MobileMenu currentPath={currentPath} booking={booking} />
      </div>
    </header>
  );
}
