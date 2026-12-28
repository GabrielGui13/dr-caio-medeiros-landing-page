import Link from "next/link";

import { CrmLink } from "@/components/ui/crm-link";
import { Icon } from "@/components/ui/icon";
import { features } from "@/config/features";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { layoutContent } from "@/content/layout";
import { cn } from "@/lib/utils";

const linkCls =
  "inline-flex min-h-14 items-center gap-2.5 rounded hover:underline";

function Col({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-label-lg text-on-primary">{title}</h2>
      {children}
    </div>
  );
}

type FooterProps = {
  className?: string;
  /** Reserva espaço para a barra de ações fixa do celular (padrão: sim) */
  withActionBar?: boolean;
};

/* Rodapé (Figma "Footer / Desktop" e "Footer / Mobile"). Endereço e horário do consultório só com features.clinic. */
export function Footer({ className, withActionBar = true }: FooterProps) {
  const c = layoutContent.footer;
  return (
    <footer
      className={cn(
        "bg-footer text-body-sm text-on-footer-muted [&_svg]:size-5",
        // anel de foco claro: o azul-marinho some no fundo escuro
        "[&_:focus-visible]:outline-primary-fixed",
        // espaço extra no celular para a barra de ações fixa (89px)
        withActionBar && "pb-[calc(89px+env(safe-area-inset-bottom))] lg:pb-0",
        className,
      )}
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-12 px-6 py-12 md:px-8 lg:py-16 lg:px-24">
        <div
          className={cn(
            "grid gap-12 lg:gap-8",
            features.clinic ? "lg:grid-cols-4" : "lg:grid-cols-3",
          )}
        >
          <div className="flex flex-col gap-3">
            <p className="text-headline-md text-on-primary">{site.name}</p>
            <p className="text-body-sm">
              {site.role} · <CrmLink />
            </p>
            <p className="max-w-64">{layoutContent.footerDescription}</p>
          </div>

          <Col title={c.contact}>
            <ul className="flex flex-col">
              <li>
                <a href={whatsappLink()} className={linkCls} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" className="size-5 shrink-0" />
                  {c.whatsapp} {site.whatsapp}
                </a>
              </li>
              <li>
                <a href={site.instagram.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  <Icon name="instagram" className="shrink-0" />
                  {c.instagram} {site.instagram.handle}
                  <span className="sr-only">{c.newTab}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={linkCls}>
                  <Icon name="mail" className="shrink-0" />
                  {site.email}
                </a>
              </li>
            </ul>
          </Col>

          <Col title={c.hours}>
            <ul className="flex flex-col gap-3">
              {site.hours.map((h) => {
                return (
                  <li key={h.text} className="flex gap-2.5">
                    <Icon
                      name={h.kind === "home" ? "home" : "clock"}
                      className="shrink-0"
                    />
                    {h.text}
                  </li>
                );
              })}
              {features.clinic &&
                site.clinicHours.map((h) => (
                  <li key={h.text} className="flex gap-2.5">
                    <Icon name="clock" className="shrink-0" />
                    {h.text}
                  </li>
                ))}
            </ul>
          </Col>

          {features.clinic && (
            <Col title={c.address}>
              <div className="flex gap-2.5">
                <Icon name="map-pin" className="shrink-0" />
                <address className="flex flex-col gap-3 not-italic">
                  <span>{site.address.street}</span>
                  <span>
                    {site.address.city} · {site.address.zip}
                  </span>
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex min-h-14 items-center font-semibold text-on-primary underline"
                  >
                    {c.directions}
                    <span className="sr-only">{c.newTab}</span>
                  </a>
                </address>
              </div>
            </Col>
          )}
        </div>

        {/* Fecho com o nome em tamanho grande (Proposta v2); repetido, por isso fora da leitura de tela */}
        <p
          aria-hidden
          className="text-[clamp(2.25rem,10vw,9.5rem)] leading-none font-bold tracking-tight whitespace-nowrap text-on-primary"
        >
          {site.name}
        </p>

        <div className="flex flex-col gap-2 text-body-sm lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {site.year} {site.name} · {site.role} · <CrmLink />
          </p>
          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-8">
            {features.privacyPolicy && (
              <Link
                href={site.privacyHref}
                className="inline-flex min-h-14 items-center rounded underline"
              >
                {c.privacy}
              </Link>
            )}
            <p className="inline-flex min-h-14 flex-wrap items-center gap-x-1">
              {c.credit}{" "}
              <a
                href={`https://wa.me/${site.credits.whatsappNumber}?text=${encodeURIComponent(site.credits.message)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center rounded underline"
              >
                {site.credits.name}
                <span className="sr-only">{c.newTab}</span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
