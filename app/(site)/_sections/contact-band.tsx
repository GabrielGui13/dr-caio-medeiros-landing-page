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
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" />
          {c.whatsapp}
        </a>
      </Button>
      {/* Cores do Instagram (tons escolhidos para o texto branco ter contraste AA) */}
      <Button
        asChild
        className="bg-[linear-gradient(45deg,#d62976_0%,#962fbf_55%,#4f5bd5_100%)] text-white hover:bg-[linear-gradient(45deg,#d62976_0%,#962fbf_55%,#4f5bd5_100%)] hover:brightness-90 active:bg-[linear-gradient(45deg,#d62976_0%,#962fbf_55%,#4f5bd5_100%)]"
      >
        <a href={site.instagram.href} target="_blank" rel="noopener noreferrer">
          <Icon name="instagram" />
          {c.instagram}
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </Button>
    </CallToAction>
  );
}
