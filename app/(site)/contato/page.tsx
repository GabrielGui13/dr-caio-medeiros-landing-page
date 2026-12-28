import type { Metadata } from "next";

import {
  ChannelList,
  ContactChannel,
  HoursTable,
  SectionGrid,
} from "@/components/sections";
import { Button } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { ResponsiveText } from "@/components/ui/responsive-text";
import { ImageSlot } from "@/components/ui/image-slot";
import { features } from "@/config/features";
import { routes } from "@/config/navigation";
import { site } from "@/config/site";
import { contactContent as c } from "@/content/contact";
import { seoContent } from "@/content/seo";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: c.seo.title,
  description: c.seo.description,
  alternates: { canonical: routes.contact },
  openGraph: {
    title: `${c.seo.title} · ${seoContent.siteName}`,
    description: c.seo.description,
    url: routes.contact,
  },
};

const hoursRows = c.hours.rows
  .filter((row) => !("clinicOnly" in row) || features.clinic)
  .map((row) => ({
    label: <ResponsiveText {...row.label} />,
    hours: <ResponsiveText {...row.hours} />,
  }));

export default function ContatoPage() {
  return (
    <>
      <section
        aria-labelledby="contato-titulo"
        className="mx-auto flex max-w-[1440px] flex-col gap-5 px-6 pt-12 pb-0 md:px-8 lg:px-24 lg:pt-24 lg:pb-16"
      >
        <h1 id="contato-titulo" className="text-display-mobile text-primary lg:text-display">
          {c.intro.title}
        </h1>
        <p className="text-body-md text-on-surface-variant lg:text-body-lg">
          <ResponsiveText {...c.intro.text} />
        </p>
      </section>

      <SectionGrid id={c.channels.id} title={c.channels.title}
        titleClassName="max-lg:sr-only"
        className="[&>div]:pt-8 max-lg:[&>div]:gap-0 lg:[&>div]:pt-0"
      >
        <ChannelList>
          <ContactChannel
            tone="whatsapp"
            icon="chat"
            label={c.channels.whatsapp.label}
            value={c.channels.whatsapp.value}
            text={<ResponsiveText {...c.channels.whatsapp.text} />}
            action={
              <Button asChild variant="whatsapp">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" />
                  {c.channels.whatsapp.action}
                </a>
              </Button>
            }
          />
          <ContactChannel
            icon="mail"
            label={c.channels.email.label}
            value={c.channels.email.value}
            text={<ResponsiveText {...c.channels.email.text} />}
            action={
              <Button asChild variant="secondary">
                <a href={`mailto:${site.email}`}>
                  <Icon name="mail" />
                  {c.channels.email.action}
                </a>
              </Button>
            }
          />
          <ContactChannel
            icon="instagram"
            label={c.channels.instagram.label}
            value={c.channels.instagram.value}
            text={<ResponsiveText {...c.channels.instagram.text} />}
            action={
              <Button asChild variant="secondary">
                <a href={site.instagram.href} target="_blank" rel="noopener noreferrer">
                  <Icon name="instagram" />
                  {c.channels.instagram.action}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </Button>
            }
          />
        </ChannelList>
      </SectionGrid>

      <SectionGrid id={c.hours.id} title={c.hours.title} tone="lowest">
        <HoursTable caption={c.hours.caption} rows={hoursRows} />
      </SectionGrid>

      {features.clinic && (
        <SectionGrid id={c.address.id} title={c.address.title}>
          <div className="flex flex-col gap-6">
            <ImageSlot id="contato-mapa" className="w-full" />
            <address className="text-body-md text-on-surface not-italic lg:text-body-lg">
              {site.address.street} · {site.address.city} · {site.address.zip}
            </address>
            <ul className="flex flex-col gap-3 sm:flex-row sm:gap-10">
              {c.address.perks.map((perk) => (
                <li key={perk.text} className="flex items-center gap-2.5 text-body-md text-on-surface">
                  <Icon name={perk.icon as IconName} />
                  {perk.text}
                </li>
              ))}
            </ul>
            <Button asChild variant="secondary" className="w-full sm:w-fit">
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
                <Icon name="map-pin" />
                {c.address.directions}
              </a>
            </Button>
          </div>
        </SectionGrid>
      )}
    </>
  );
}
