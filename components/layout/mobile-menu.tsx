"use client";

import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { isActivePath, navLinks } from "@/config/navigation";
import { site } from "@/config/site";
import { layoutContent } from "@/content/layout";
import { cn } from "@/lib/utils";
import { useCurrentPath } from "./use-current-path";

type MobileMenuProps = {
  currentPath?: string;
  booking?: boolean;
};

/*
 * Menu do celular: folha lateral (Radix Dialog) com foco preso, Esc fecha e o foco
 * volta ao botão "Menu". O botão Fechar (ícone close) vem do SheetContent.
 */
export function MobileMenu({ currentPath, booking: forceBooking }: MobileMenuProps) {
  const { path, booking } = useCurrentPath(currentPath, forceBooking);
  const c = layoutContent.header;
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="secondary" icon={<Icon name="menu" />} className="min-h-12 gap-2 px-4">
          {c.menu}
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="gap-0 p-4">
        <SheetTitle className="flex h-14 items-center">{c.menuTitle}</SheetTitle>
        <SheetDescription className="sr-only">{c.menuDescription}</SheetDescription>
        <nav aria-label={c.mobileNavLabel} className="mt-6 flex flex-col">
          {navLinks.map((l) => {
            const active = !booking && isActivePath(l.href, path);
            return (
              <SheetClose asChild key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-14 items-center rounded px-2 text-label-lg",
                    active
                      ? "border-l-[3px] border-secondary bg-surface-container-low text-primary"
                      : "text-on-surface-variant",
                  )}
                >
                  {l.label}
                </Link>
              </SheetClose>
            );
          })}
        </nav>
        <div className="mt-6">
          <SheetClose asChild>
            <Button asChild className="w-full">
              <Link href={site.bookingHref} aria-current={booking ? "page" : undefined}>
                <Icon name="calendar" />
                {c.book}
              </Link>
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
