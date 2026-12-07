import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { ImageSlot } from "@/components/ui/image-slot";
import { Button } from "@/components/ui/button";
import { ResponsiveText } from "@/components/ui/responsive-text";
import { homeContent } from "@/content/home";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";

const c = homeContent.hero;

export function Hero() {
  return (
    <section className="mx-auto grid max-w-[1440px] gap-8 px-6 pt-8 pb-12 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:items-center lg:gap-12 lg:px-24 lg:pt-24 lg:pb-16 xl:grid-cols-[minmax(0,1fr)_512px] xl:gap-24">
      <div className="flex flex-col items-start gap-6 lg:gap-8">
        <p className="text-label-lg text-secondary">{c.support}</p>
        <h1 className="text-display-mobile text-primary xl:text-display">
          {c.title}
        </h1>
        <p className="text-body-md text-on-surface-variant lg:text-body-lg">
          <ResponsiveText {...c.subtitle} />
        </p>
        <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
          <Button asChild>
            <Link href={site.bookingHref}>
              <Icon name="calendar" />
              {c.book}
            </Link>
          </Button>
          <Button asChild variant="whatsapp">
            <a href={whatsappLink()}>
              <Icon name="whatsapp" />
              {c.whatsapp}
            </a>
          </Button>
        </div>
      </div>
      <div className="relative">
        <ImageSlot id="inicio-retrato" className="w-full md:aspect-[2/1]" />
        <div className="absolute bottom-0 left-0 flex flex-col gap-0.5 bg-primary px-4 py-3 md:px-5 md:py-3.5">
          <p className="text-label-md text-on-primary md:text-label-lg">{c.crm}</p>
          <p className="hidden text-body-sm text-primary-fixed md:block">{c.crmNote}</p>
        </div>
      </div>
    </section>
  );
}
