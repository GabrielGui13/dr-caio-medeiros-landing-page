import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type ImagePlaceholderProps = React.ComponentProps<"div"> & {
  /** Descrição da foto prevista; vira o texto visível e o aria-label */
  description: string;
};

/*
 * Espaço reservado para fotos ainda não entregues.
 * Trocar por next/image quando as fotos reais chegarem.
 * O tamanho vem do className (aspect-ratio, altura, largura).
 */
export function ImagePlaceholder({
  description,
  className,
  ...props
}: ImagePlaceholderProps) {
  return (
    <div
      {...props}
      role="img"
      aria-label={description}
      className={cn(
        "flex items-center justify-center bg-surface-container-high p-4",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="flex flex-col items-center gap-2 text-center text-body-sm text-on-surface-variant"
      >
        <Icon name="image" className="size-8" />
        <span>Foto: {description}</span>
      </div>
    </div>
  );
}
