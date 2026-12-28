"use client";

import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { isActivePath, navLinks } from "@/config/navigation";
import { site } from "@/config/site";
import { layoutContent } from "@/content/layout";
import { cn } from "@/lib/utils";
import { useCurrentPath } from "./use-current-path";

type HeaderNavProps = {
  currentPath?: string;
  /** Variante "Agendamento": nenhum item do menu ativo e indicador sob o botão Agendar */
  booking?: boolean;
  className?: string;
};

/* Menu do desktop. Client só para ler o caminho atual (aria-current e indicador). */
export function HeaderNav({ currentPath, booking: forceBooking, className }: HeaderNavProps) {
  const { path, booking } = useCurrentPath(currentPath, forceBooking);
  return (
    <nav
      aria-label={layoutContent.header.navLabel}
      className={cn("items-center gap-10", className)}
    >
      <ul className="flex items-center gap-8">
        {navLinks.map((l) => {
          const active = !booking && isActivePath(l.href, path);
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex h-14 items-center rounded text-label-lg",
                  active ? "text-primary" : "text-on-surface-variant hover:text-primary",
                )}
              >
                {l.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-2 h-1 bg-secondary"
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
      <Button
        asChild
        className={cn(
          booking &&
            "after:absolute after:inset-x-0 after:-bottom-3 after:h-1 after:bg-secondary",
        )}
      >
        <Link href={site.bookingHref} aria-current={booking ? "page" : undefined}>
          <Icon name="calendar" />
          {layoutContent.header.book}
        </Link>
      </Button>
    </nav>
  );
}
