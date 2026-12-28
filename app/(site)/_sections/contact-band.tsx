import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { CallToAction } from "@/components/sections/call-to-action";
import { homeContent } from "@/content/home";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";

const c = homeContent.contact;

/* Faixa clara: o verde fica só no botão do WhatsApp */
export function ContactBand() {
  return (
    <CallToAction id="contato" tone="soft" title={c.title} text={c.text}>
      <Button asChild variant="whatsapp">
        <a href={whatsappLink()}>
          <Icon name="whatsapp" />
          {c.whatsapp}
        </a>
      </Button>
      <Button asChild variant="secondary">
        <a href={site.instagram.href} target="_blank" rel="noopener noreferrer">
          <Icon name="instagram" />
          {c.instagram}
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </Button>
    </CallToAction>
  );
}
