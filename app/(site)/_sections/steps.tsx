import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { homeContent } from "@/content/home";
import { site } from "@/config/site";

const c = homeContent.steps;

export function Steps() {
  return (
    <section aria-labelledby="passos-titulo" className="bg-surface-container-lowest">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-6 py-14 md:px-8 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:gap-24 lg:px-24 lg:py-30">
        <div className="flex flex-col items-start gap-6">
          <h2 id="passos-titulo" className="text-section-mobile text-primary lg:text-section">
            {c.title}
          </h2>
          <p className="text-body-md text-on-surface lg:text-body-lg">{c.text}</p>
          <Button asChild className="hidden lg:inline-flex">
            <Link href={site.bookingHref}>
              <Icon name="calendar" />
              {c.cta}
            </Link>
          </Button>
        </div>
        <ol className="flex flex-col">
          {c.items.map((item, i) => (
            <li key={item.title} className="flex items-center gap-5 py-3 lg:gap-8 lg:py-7">
              <span aria-hidden className="w-10 shrink-0 text-[3rem] leading-none font-bold text-secondary lg:w-14 lg:text-[4.5rem]">
                {i + 1}
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-headline-md-mobile text-primary lg:text-headline-md">{item.title}</span>
                <span className="text-body-sm text-on-surface-variant lg:text-body-md">{item.text}</span>
              </span>
            </li>
          ))}
        </ol>
        <Button asChild className="w-full lg:hidden">
          <Link href={site.bookingHref}>
            <Icon name="calendar" />
            {c.cta}
          </Link>
        </Button>
      </div>
    </section>
  );
}
