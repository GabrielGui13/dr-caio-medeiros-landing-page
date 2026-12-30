import { cn } from "@/lib/utils";

type CallToActionProps = {
  id?: string;
  title: string;
  text?: React.ReactNode;
  /** "soft": faixa clara (Sobre); "primary": faixa azul-marinho (Início) */
  tone?: "soft" | "primary";
  /** Inverte a ordem dos botões no celular (o principal vem primeiro no Figma) */
  reverseOnMobile?: boolean;
  /** Botões (Button asChild) */
  children: React.ReactNode;
};

/* Chamada final: título (e texto) à esquerda, botões à direita */
export function CallToAction({
  id = "chamada",
  title,
  text,
  tone = "soft",
  reverseOnMobile,
  children,
}: CallToActionProps) {
  const dark = tone === "primary";
  return (
    <section
      aria-labelledby={`${id}-titulo`}
      className={dark ? "bg-primary" : "bg-surface-container-low"}
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 py-12 md:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-24 lg:py-[72px]">
        <div className="flex max-w-[640px] flex-col gap-2">
          <h2
            id={`${id}-titulo`}
            className={cn(
              "text-headline-lg-mobile lg:text-headline-lg",
              dark ? "text-on-primary" : "text-primary",
            )}
          >
            {title}
          </h2>
          {text && (
            <p className={cn("text-body-md lg:text-body-lg", dark ? "text-primary-fixed" : "text-on-surface-variant")}>{text}</p>
          )}
        </div>
        <div
          className={cn(
            "flex gap-4 sm:flex-row sm:flex-wrap lg:shrink-0",
            reverseOnMobile ? "flex-col-reverse" : "flex-col",
            dark && "[&_:focus-visible]:outline-primary-fixed",
          )}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
