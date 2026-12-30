import Link from "next/link";

import { CrmLink } from "@/components/ui/crm-link";
import { Icon } from "@/components/ui/icon";
import { ImageSlot } from "@/components/ui/image-slot";
import { Button } from "@/components/ui/button";
import { homeContent } from "@/content/home";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";

const c = homeContent.hero;

/* Primeira tela: título grande à esquerda, foto real ocupando a metade direita até a borda */
export function Hero() {
  return (
    <section className="mx-auto grid max-w-[1440px] lg:grid-cols-[minmax(0,1fr)_minmax(0,47%)] lg:items-stretch">
      <div className="flex flex-col items-start gap-6 px-6 pt-8 pb-10 md:px-8 lg:justify-center lg:gap-8 lg:py-20 lg:pr-16 lg:pl-24">
        <h1 className="text-display-mobile text-primary lg:text-section min-[1440px]:text-display">{c.title}</h1>
        <p className="max-w-[36rem] text-body-md text-on-surface lg:text-[1.375rem] lg:leading-normal">
          {c.subtitle}
        </p>
        <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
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
        <ul role="list" className="flex flex-wrap gap-x-6 gap-y-2 text-label-md text-on-surface-variant">
          <li className="flex items-center gap-2">
            <Icon name="award" aria-hidden className="size-6" />
            <CrmLink />
          </li>
          <li className="flex items-center gap-2">
            <Icon name="stethoscope" aria-hidden className="size-6" />
            {c.specialty}
          </li>
          <li className="flex items-center gap-2">
            <Icon name="map-pin" aria-hidden className="size-6" />
            {c.area}
          </li>
        </ul>
      </div>
      <div className="relative mx-6 md:mx-8 lg:mx-0">
        <ImageSlot id="inicio-retrato" className="w-full md:aspect-[2/1] lg:aspect-auto lg:h-full lg:min-h-[640px] lg:rounded-none" />
        <div className="absolute bottom-0 left-0 flex flex-col gap-0.5 bg-primary px-4 py-3 md:px-6 md:py-4">
          <p className="text-label-md text-on-primary md:text-label-lg">{c.tag.name}</p>
          <p className="text-body-sm text-primary-fixed">{c.tag.role}</p>
        </div>
      </div>
    </section>
  );
}
