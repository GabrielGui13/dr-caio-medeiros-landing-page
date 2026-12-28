import Link from "next/link";

import {
  IconArrowRight,
  IconCheckCircle,
  IconHome,
  IconVideo,
} from "@/components/icons";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { Button } from "@/components/ui/button";
import { homeContent } from "@/lib/content/home";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const c = homeContent.services;
const icons = { home: IconHome, video: IconVideo };

export function Services() {
  return (
    <section
      aria-labelledby="servicos-titulo"
      className="bg-surface-container-lowest"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-12 md:px-8 lg:px-24 lg:py-24">
        <div className="flex items-end justify-between gap-8 pb-8 lg:pb-12">
          <div className="flex max-w-[720px] flex-col gap-3">
            <h2
              id="servicos-titulo"
              className="text-headline-lg-mobile text-primary lg:text-headline-lg"
            >
              {c.title}
            </h2>
            <p className="text-body-md text-on-surface-variant lg:text-body-lg">{c.text}</p>
          </div>
          <Button asChild variant="secondary" className="hidden border-2 lg:inline-flex">
            <Link href={site.servicesHref}>
              <IconArrowRight aria-hidden="true" />
              {c.all}
            </Link>
          </Button>
        </div>
        <div className="border-t border-primary">
          {c.items.map((item) => {
            const Icon = icons[item.icon];
            return (
              <article
                key={item.id}
                id={item.id}
                className="flex scroll-mt-32 flex-col gap-6 border-b border-border py-8 lg:items-center lg:gap-16 lg:py-10 lg:odd:flex-row lg:even:flex-row-reverse"
              >
                <ImagePlaceholder
                  description={item.photo}
                  className={cn(
                    "h-[220px] w-full shrink-0 rounded md:h-[260px] lg:w-[380px] xl:w-[420px]",
                  )}
                />
                <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
                  <div className="flex items-center gap-3">
                    <Icon aria-hidden="true" className="size-8 shrink-0 text-primary" />
                    <h3 className="text-headline-lg-mobile text-primary lg:text-headline-lg">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-body-md text-on-surface-variant lg:text-body-lg">{item.text}</p>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                    <p className="text-label-lg text-on-surface">{item.price}</p>
                    <p className="flex items-center gap-1.5 text-label-lg text-secondary">
                      <IconCheckCircle aria-hidden="true" className="size-5" />
                      {c.badge}
                    </p>
                  </div>
                  <Button
                    asChild
                    variant="secondary"
                    className="w-full border-2 sm:w-auto"
                  >
                    <Link href={item.href}>
                      <IconArrowRight aria-hidden="true" />
                      {item.cta}
                    </Link>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
