import Link from "next/link";

import { CrmLink } from "@/components/ui/crm-link";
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

function Wordmark({ compact }: { compact?: boolean }) {
  // No celular só o nome, menor: a especialidade e o CRM aparecem no hero e no rodapé
  if (compact) {
    return (
      <Link href="/" className="rounded text-headline-md-mobile text-primary">
        {site.name}
      </Link>
    );
  }
  return (
    // O CRM é um link próprio (CREMERN), então fica fora do link do nome
    <div className="flex flex-col gap-1">
      <Link href="/" className="rounded text-headline-md text-primary">
        {site.name}
      </Link>
      <span className="text-body-sm text-on-surface-variant">
        {site.role} · <CrmLink />
      </span>
    </div>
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
        className={cn("h-[72px] items-center justify-between gap-3 px-4", showMobile)}
      >
        <Wordmark compact />
        <MobileMenu currentPath={currentPath} booking={booking} />
      </div>
    </header>
  );
}
