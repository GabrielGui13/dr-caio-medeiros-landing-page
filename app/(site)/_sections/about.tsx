import Link from "next/link";

import { IconUser } from "@/components/icons";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { Button } from "@/components/ui/button";
import { homeContent } from "@/lib/content/home";
import { site } from "@/lib/site";

const c = homeContent.about;

export function About() {
  return (
    <section
      aria-labelledby="sobre-titulo"
      className="bg-surface-container-low"
    >
      <div className="mx-auto grid max-w-[1440px] gap-6 px-6 py-12 md:px-8 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:items-center lg:gap-x-12 lg:px-24 lg:py-24 xl:grid-cols-[460px_minmax(0,1fr)] xl:gap-x-24">
        {/* Mobile: título, foto, texto, botão; desktop: foto à esquerda ocupando as 3 linhas */}
        <h2
          id="sobre-titulo"
          className="text-display-mobile text-primary lg:col-start-2 lg:row-start-1 lg:self-end xl:text-display"
        >
          {c.title}
        </h2>
        <ImagePlaceholder
          description={c.photo}
          className="h-[260px] w-full rounded md:h-[360px] lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:h-[520px]"
        />
        <p className="text-body-md text-on-surface-variant lg:text-body-lg lg:col-start-2 lg:row-start-2">
          {c.text}
        </p>
        <Button
          asChild
          variant="secondary"
          className="w-full border-2 sm:w-fit lg:col-start-2 lg:row-start-3 lg:self-start"
        >
          <Link href={site.aboutHref}>
            <IconUser aria-hidden="true" />
            {c.cta}
          </Link>
        </Button>
      </div>
    </section>
  );
}
