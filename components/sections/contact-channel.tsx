import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type ContactChannelProps = {
  icon: IconName;
  /** Cor do quadrado do ícone: "whatsapp" (verde) ou "primary" (azul-marinho) */
  tone?: "primary" | "whatsapp";
  /** Ex.: "WhatsApp · (00) 00000-0000" */
  title: string;
  text: string;
  /** Botão de ação (Button asChild) */
  action: React.ReactNode;
};

/* Canal de contato (<li>): ícone, título com o valor, descrição e ação. Use dentro de <ChannelList>. */
export function ContactChannel({
  icon,
  tone = "primary",
  title,
  text,
  action,
}: ContactChannelProps) {
  return (
    <li className="flex flex-col gap-4 border-b border-border py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 lg:py-7">
      <div className="flex items-center gap-4">
        <span
          className={cn(
            "flex size-12 shrink-0 lg:size-14 items-center justify-center rounded text-on-primary",
            tone === "whatsapp" ? "bg-secondary" : "bg-primary",
          )}
        >
          <Icon name={icon} className="size-6 lg:size-7" />
        </span>
        <div className="flex min-w-0 flex-col">
          <p className="text-headline-md-mobile text-primary lg:text-headline-md">{title}</p>
          <p className="text-body-md text-on-surface-variant">{text}</p>
        </div>
      </div>
      <div className="flex shrink-0 flex-col sm:items-end [&>*]:w-full sm:[&>*]:w-auto">
        {action}
      </div>
    </li>
  );
}

/* Lista de canais com filete azul-marinho no topo */
export function ChannelList({ children }: { children: React.ReactNode }) {
  return <ul className="border-t-2 border-primary">{children}</ul>;
}
