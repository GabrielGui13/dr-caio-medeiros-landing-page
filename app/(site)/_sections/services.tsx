import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { bookingWithType } from "@/config/navigation";
import { site } from "@/config/site";
import { homeContent } from "@/content/home";

const c = homeContent.services;

/* Dois blocos grandes de escolha, lado a lado no desktop */
export function Services() {
  return (
    <section aria-labelledby="servicos-titulo" className="mx-auto max-w-[1440px] px-6 py-14 md:px-8 lg:px-24 lg:py-30">
      <div className="flex items-end justify-between gap-8 pb-6 lg:pb-12">
        <h2 id="servicos-titulo" className="text-section-mobile text-primary lg:text-section">
          {c.title}
        </h2>
        <Link
          href={site.servicesHref}
          className="hidden min-h-14 items-center gap-2 rounded text-label-lg text-primary underline underline-offset-4 hover:no-underline lg:inline-flex"
        >
          {c.all}
          <Icon name="arrow-right" aria-hidden />
        </Link>
      </div>
      <ul role="list" className="grid gap-5 lg:grid-cols-2 lg:gap-6">
        {c.items.map((item) => (
          <li
            key={item.id}
            id={item.id}
            className="flex flex-col items-start gap-4 bg-surface-container px-6 py-7 lg:gap-6 lg:p-12"
          >
            <Icon name={item.icon} aria-hidden className="size-12 text-secondary lg:size-14" />
            <h3 className="text-[1.875rem] leading-tight font-bold tracking-tight text-primary lg:text-[2.5rem]">
              {item.title}
            </h3>
            <p className="max-w-[32rem] text-body-md text-on-surface lg:text-body-lg">{item.text}</p>
            <p className="flex items-start gap-2 text-label-lg text-on-surface">
              <Icon name="map-pin" aria-hidden className="mt-px shrink-0 text-secondary" />
              {item.area}
            </p>
            {/* Valor e botão presos ao pé do bloco: ficam na mesma altura nos dois lado a lado */}
            <div className="mt-auto flex w-full flex-col items-start gap-1 pt-2">
              <p className="text-headline-md-mobile text-primary lg:text-headline-md">{item.price}</p>
              <p className="text-body-sm text-on-surface-variant">{item.rates}</p>
              <Button asChild className="mt-4 w-full whitespace-normal text-center sm:w-auto">
                <Link href={bookingWithType(item.type)}>
                  <Icon name="calendar" />
                  {item.cta}
                </Link>
              </Button>
            </div>
          </li>
        ))}
      </ul>
      <Link
        href={site.servicesHref}
        className="mt-4 inline-flex min-h-14 items-center gap-2 rounded text-label-lg text-primary underline underline-offset-4 lg:hidden"
      >
        {c.all}
        <Icon name="arrow-right" aria-hidden />
      </Link>
    </section>
  );
}
