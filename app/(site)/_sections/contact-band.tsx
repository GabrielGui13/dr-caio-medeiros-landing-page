import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { ResponsiveText } from "@/components/ui/responsive-text";
import { CallToAction } from "@/components/sections/call-to-action";
import { homeContent } from "@/content/home";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";

const c = homeContent.contact;

export function ContactBand() {
  return (
    <CallToAction id="contato" tone="primary" title={c.title} text={<ResponsiveText {...c.text} />}>
      <Button asChild variant="whatsapp">
        <a href={whatsappLink()}>
          <Icon name="whatsapp" />
          {c.whatsapp}
        </a>
      </Button>
      <Button asChild variant="light">
        <a href={site.phoneHref}>
          <Icon name="phone" />
          {c.call}
        </a>
      </Button>
    </CallToAction>
  );
}
