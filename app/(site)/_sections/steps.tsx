import Link from "next/link";

import { IconCalendar } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { homeContent } from "@/lib/content/home";
import { site } from "@/lib/site";

const c = homeContent.steps;

export function Steps() {
  return (
    <section
      aria-labelledby="passos-titulo"
      className="mx-auto flex max-w-[1440px] flex-col items-start gap-8 px-6 py-12 md:px-8 lg:gap-12 lg:px-24 lg:py-24"
    >
      <h2
        id="passos-titulo"
        className="text-headline-lg-mobile text-primary lg:text-headline-lg"
      >
        {c.title}
      </h2>
      <ol role="list" className="flex w-full list-none flex-col lg:flex-row">
        {c.items.map((item, i) => (
          <li
            key={item.title}
            className="flex gap-5 border-t border-border py-6 first:border-t-0 first:pt-0 lg:flex-1 lg:flex-col lg:gap-3 lg:border-t-0 lg:px-10 lg:py-0 lg:first:pl-0 lg:[&:not(:first-child)]:border-l"
          >
            <span
              aria-hidden="true"
              className="w-10 shrink-0 text-5xl leading-none font-bold text-secondary lg:w-auto lg:text-[64px]"
            >
              {i + 1}
            </span>
            <div className="flex flex-col gap-2 lg:gap-3">
              <h3 className="text-headline-md-mobile text-primary lg:text-headline-md">
                {item.title}
              </h3>
              <p className="text-body-md text-on-surface-variant">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <Button asChild className="w-full sm:w-auto">
        <Link href={site.bookingHref}>
          <IconCalendar aria-hidden="true" />
          {c.cta}
        </Link>
      </Button>
    </section>
  );
}
