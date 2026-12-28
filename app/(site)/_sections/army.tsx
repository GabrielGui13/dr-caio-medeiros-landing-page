import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { ImageSlot } from "@/components/ui/image-slot";
import { PhotoZoom } from "@/components/ui/photo-zoom";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { images } from "@/content/images";
import { homeContent } from "@/content/home";

const c = homeContent.army;

/* Faixa azul-marinho de ponta a ponta: a trajetória militar como prova de credibilidade */
export function Army() {
  return (
    <section aria-labelledby="exercito-titulo" className="bg-primary text-on-primary">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
        <ImageSlot id={c.image} className="w-full rounded-none lg:aspect-auto lg:h-full lg:min-h-[720px]" />
        <div className="flex flex-col items-start justify-center gap-6 px-6 py-10 md:px-8 lg:gap-8 lg:py-20 lg:pr-24 lg:pl-20 [&_:focus-visible]:outline-primary-fixed">
          <h2 id="exercito-titulo" className="text-[2.25rem] leading-[1.05] font-bold tracking-tight lg:text-[3.5rem]">
            {c.title}
          </h2>
          <p className="max-w-[34rem] text-body-md text-primary-fixed lg:text-body-lg">{c.text}</p>
          <ul role="list" className="flex flex-col gap-4">
            {c.facts.map((f) => (
              <li key={f.text} className="flex items-center gap-4 text-label-lg">
                <Icon name={f.icon} aria-hidden className="size-7 shrink-0 text-inverse-primary" />
                {f.text}
              </li>
            ))}
          </ul>
          <div className="grid w-full max-w-[520px] grid-cols-2 gap-3 lg:gap-4">
            {c.gallery.map((id) => (
              <PhotoZoom key={id} src={images[id].src ?? ""} alt={images[id].alt} className="w-full">
                <ImageSlot id={id} className="w-full transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none" />
              </PhotoZoom>
            ))}
          </div>
          <Button asChild variant="light" className="w-full sm:w-auto">
            <Link href={`${site.aboutHref}#trajetoria`}>
              <Icon name="arrow-right" />
              {c.cta}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
