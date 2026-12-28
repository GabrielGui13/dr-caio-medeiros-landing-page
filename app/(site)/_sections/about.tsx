import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { ImageSlot } from "@/components/ui/image-slot";
import { Button } from "@/components/ui/button";
import { homeContent } from "@/content/home";
import { site } from "@/config/site";

const c = homeContent.about;

export function About() {
  return (
    <section aria-labelledby="sobre-titulo">
      <div className="mx-auto grid max-w-[1440px] gap-6 px-6 py-14 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:items-center lg:gap-x-24 lg:px-24 lg:py-30">
        {/* Celular: título, foto, texto, botão; desktop: texto à esquerda e foto à direita */}
        <h2 id="sobre-titulo" className="text-section-mobile text-primary lg:col-start-1 lg:row-start-1 lg:self-end lg:text-section">
          {c.title}
        </h2>
        <ImageSlot id={c.image} className="w-full md:aspect-[2/1] lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:aspect-(--slot-ratio)" />
        <p className="max-w-[36rem] text-body-md text-on-surface lg:col-start-1 lg:row-start-2 lg:text-body-lg">{c.text}</p>
        <Button asChild variant="secondary" className="w-full sm:w-fit lg:col-start-1 lg:row-start-3 lg:self-start">
          <Link href={site.aboutHref}>
            <Icon name="user" />
            {c.cta}
          </Link>
        </Button>
      </div>
    </section>
  );
}
