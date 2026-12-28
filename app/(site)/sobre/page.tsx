import { CrmLink } from "@/components/ui/crm-link";
import type { Metadata } from "next";
import Link from "next/link";

import {
  CallToAction,
  Quote,
  SectionGrid,
  TermList,
  Timeline,
} from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { ImageSlot } from "@/components/ui/image-slot";
import { CopyText } from "@/components/ui/responsive-text";
import { routes } from "@/config/navigation";
import { site } from "@/config/site";
import { aboutContent as c } from "@/content/about";
import { seoContent } from "@/content/seo";

export const metadata: Metadata = {
  title: c.seo.title,
  description: c.seo.description,
  alternates: { canonical: routes.about },
  openGraph: {
    title: `${c.seo.title} · ${seoContent.siteName}`,
    description: c.seo.description,
    url: routes.about,
  },
};

export default function SobrePage() {
  return (
    <>
      <section
        aria-labelledby="apresentacao-titulo"
        className="mx-auto grid max-w-[1440px] gap-6 px-6 py-12 md:px-8 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:grid-rows-[1fr_auto_auto_auto_auto_1fr] lg:gap-x-12 lg:px-24 lg:py-24 xl:grid-cols-[460px_minmax(0,1fr)] xl:gap-x-24"
      >
        <h1
          id="apresentacao-titulo"
          className="text-display-mobile text-primary lg:col-start-2 lg:row-start-2 xl:text-display"
        >
          {c.intro.title}
        </h1>
        <p className="text-body-md text-on-surface-variant lg:col-start-2 lg:row-start-3 lg:text-body-lg">
          {c.intro.paragraphs[0]}
        </p>
        <div className="relative lg:col-start-1 lg:row-span-6 lg:row-start-1">
          <ImageSlot id={c.intro.image} className="w-full md:aspect-[2/1] lg:aspect-(--slot-ratio)" />
          <div className="absolute right-0 bottom-0 hidden flex-col md:flex gap-0.5 bg-primary px-5 py-3.5">
            <p className="text-label-lg text-on-primary [&_:focus-visible]:outline-primary-fixed">
              <CrmLink />
            </p>
            <p className="text-body-sm text-primary-fixed">{c.intro.role}</p>
          </div>
        </div>
        <p className="text-body-md text-on-surface-variant lg:col-start-2 lg:row-start-4 lg:text-body-lg">
          <CopyText>{c.intro.paragraphs[1]}</CopyText>
        </p>
        <Button asChild className="w-full sm:w-fit lg:col-start-2 lg:row-start-5 lg:self-start">
          <Link href={site.bookingHref}>
            <Icon name="calendar" />
            {c.intro.cta}
          </Link>
        </Button>
      </section>

      <SectionGrid
        id={c.training.id}
        title={c.training.title}
        intro={c.training.intro}
        introClassName="hidden md:block"
        tone="lowest"
      >
        <Timeline items={c.training.items} />
      </SectionGrid>

      <SectionGrid id={c.gallery.id} title={c.gallery.title} intro={c.gallery.intro}>
        {/* Legenda colada na foto e fotos mais afastadas entre si: cada legenda fica com a sua */}
        <ul role="list" className="grid gap-10 sm:grid-cols-2 sm:gap-x-6">
          {c.gallery.items.map((item) => (
            <li key={item.image}>
              <figure className="flex flex-col gap-2">
                <ImageSlot id={item.image} className="w-full" />
                <figcaption className="text-body-md text-on-surface-variant">{item.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </SectionGrid>

      <Quote cite={c.quote.cite}>{c.quote.text}</Quote>

      <SectionGrid
        id={c.consultation.id}
        title={c.consultation.title}
        intro={c.consultation.intro}
        introClassName="hidden md:block"
      >
        <TermList
          items={c.consultation.items.map((i) => ({
            term: i.term,
            description: <CopyText>{i.description}</CopyText>,
          }))}
        />
      </SectionGrid>

      <CallToAction id="chamada" title={c.cta.title} reverseOnMobile>
        <Button asChild variant="secondary">
          <Link href={site.servicesHref}>
            <Icon name="arrow-right" />
            {c.cta.services}
          </Link>
        </Button>
        <Button asChild>
          <Link href={site.bookingHref}>
            <Icon name="calendar" />
            {c.cta.book}
          </Link>
        </Button>
      </CallToAction>
    </>
  );
}
