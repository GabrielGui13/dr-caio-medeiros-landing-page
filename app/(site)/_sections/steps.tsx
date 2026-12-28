import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { NumberedSteps } from "@/components/sections/numbered-steps";
import { Button } from "@/components/ui/button";
import { homeContent } from "@/content/home";
import { site } from "@/config/site";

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
      <NumberedSteps items={c.items} />
      <Button asChild className="w-full sm:w-auto">
        <Link href={site.bookingHref}>
          <Icon name="calendar" />
          {c.cta}
        </Link>
      </Button>
    </section>
  );
}
