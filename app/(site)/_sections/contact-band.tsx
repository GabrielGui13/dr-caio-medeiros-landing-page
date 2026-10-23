import { IconPhone } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { homeContent } from "@/lib/content/home";
import { site } from "@/lib/site";

const c = homeContent.contact;

export function ContactBand() {
  return (
    <section aria-labelledby="contato-titulo" className="bg-primary">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 py-12 md:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-24 lg:py-[72px]">
        <div className="flex max-w-[640px] flex-col gap-2">
          <h2
            id="contato-titulo"
            className="text-headline-lg-mobile text-on-primary lg:text-headline-lg"
          >
            {c.title}
          </h2>
          <p className="text-body-md text-primary-fixed lg:text-body-lg">{c.text}</p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap lg:shrink-0 [&_:focus-visible]:outline-primary-fixed">
          <Button asChild variant="whatsapp">
            <a href={site.whatsappHref}>
              <WhatsAppIcon aria-hidden="true" />
              {c.whatsapp}
            </a>
          </Button>
          <Button asChild variant="light">
            <a href={site.phoneHref}>
              <IconPhone aria-hidden="true" />
              {c.call}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
