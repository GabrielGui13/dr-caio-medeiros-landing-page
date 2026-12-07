import { Icon } from "@/components/ui/icon";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type WhatsAppHelpProps = {
  question: string;
  link: string;
  message: string;
  /** Cartão todo é clicável */
  className?: string;
};

/* Caixa verde "Prefere agendar por mensagem? Falar pelo WhatsApp" (Figma "Ajuda") */
export function WhatsAppHelp({ question, link, message, className }: WhatsAppHelpProps) {
  return (
    <div
      className={cn(
        "relative flex items-center gap-3 rounded bg-secondary-container p-4 text-body-sm text-on-secondary-container md:items-start md:gap-4 md:p-5 md:text-body-md",
        className,
      )}
    >
      <Icon name="chat" className="size-7 shrink-0" />
      <div className="flex flex-col gap-0.5 md:gap-1">
        <p>{question}</p>
        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-label-lg underline underline-offset-4 after:absolute after:inset-0 after:rounded"
        >
          {link}
          <span className="sr-only"> (abre o WhatsApp em outra aba)</span>
        </a>
      </div>
    </div>
  );
}
