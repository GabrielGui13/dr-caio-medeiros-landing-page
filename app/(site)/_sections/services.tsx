import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { ServiceList, ServiceRow } from "@/components/sections/service-row";
import { Button } from "@/components/ui/button";
import { ResponsiveText } from "@/components/ui/responsive-text";
import { homeContent } from "@/content/home";
import { site } from "@/config/site";

const c = homeContent.services;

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
            <p className="text-body-md text-on-surface-variant lg:text-body-lg">
              <ResponsiveText {...c.text} />
            </p>
          </div>
          <Button asChild variant="secondary" className="hidden border-2 lg:inline-flex">
            <Link href={site.servicesHref}>
              <Icon name="arrow-right" />
              {c.all}
            </Link>
          </Button>
        </div>
        <ServiceList>
          {c.items.map((item, i) => (
            <ServiceRow
              key={item.id}
              id={item.id}
              reverse={i % 2 === 1}
              image={item.image}
              icon={item.icon}
              title={item.title}
              text={<ResponsiveText {...item.text} />}
              price={item.price}
              note={c.badge}
              actions={
                <Button asChild variant="secondary" className="w-full border-2 sm:w-auto">
                  <Link href={item.href}>
                    <Icon name="arrow-right" />
                    {item.cta}
                  </Link>
                </Button>
              }
            />
          ))}
        </ServiceList>
      </div>
    </section>
  );
}
