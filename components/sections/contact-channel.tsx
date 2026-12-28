import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type ContactChannelProps = {
  icon: IconName;
  /** Cor do quadrado do ícone: "whatsapp" (verde) ou "primary" (azul-marinho) */
  tone?: "primary" | "whatsapp";
  /** Nome do canal, ex.: "WhatsApp" */
  label: string;
  /** Telefone ou e-mail; no celular fica numa linha própria, no desktop segue o nome após " · " */
  value: string;
  text: React.ReactNode;
  /** Botão de ação (Button asChild) */
  action: React.ReactNode;
};

/*
 * Canal de contato (<li>): ícone, nome com o valor, descrição e ação. Use dentro de <ChannelList>.
 * Celular: ícone + nome/valor no topo, descrição e botão em largura total abaixo (Figma 27:903).
 */
export function ContactChannel({
  icon,
  tone = "primary",
  label,
  value,
  text,
  action,
}: ContactChannelProps) {
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-3 border-b border-border py-5 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-x-4 md:gap-y-0 lg:py-7">
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded text-on-primary md:row-span-2 md:size-12 lg:size-14",
          tone === "whatsapp" ? "bg-secondary" : "bg-primary",
        )}
      >
        <Icon name={icon} className="size-6 lg:size-7" />
      </span>
      <p className="min-w-0 text-label-lg text-primary md:self-end md:text-headline-md-mobile lg:text-headline-md">
        {label}{" "}
        <span aria-hidden="true" className="hidden md:inline">
          {"· "}
        </span>
        <span className="block break-words font-normal text-on-surface md:inline md:font-semibold md:text-primary">{value}</span>
      </p>
      <p className="col-span-2 text-body-sm text-on-surface-variant md:text-body-md md:col-span-1 md:col-start-2 md:self-start">
        {text}
      </p>
      <div className="col-span-2 flex flex-col md:col-span-1 md:col-start-3 md:row-span-2 md:row-start-1 md:items-end [&>*]:w-full md:[&>*]:w-auto">
        {action}
      </div>
    </li>
  );
}

/* Lista de canais com filete azul-marinho no topo */
export function ChannelList({ children }: { children: React.ReactNode }) {
  return <ul className="border-t-2 border-primary">{children}</ul>;
}
