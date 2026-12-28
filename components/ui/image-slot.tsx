import Image from "next/image";
import type { CSSProperties } from "react";

import { Icon } from "@/components/ui/icon";
import { images, type ImageId } from "@/content/images";
import { cn } from "@/lib/utils";

type ImageSlotProps = {
  /** Vaga registrada em content/images.ts */
  id: ImageId;
  /** Posicionamento/tamanho (largura, margens, grid). A proporção já vem do registro */
  className?: string;
};

/*
 * Vaga de foto. Tudo (proporção, sizes, alt, descrição) vem de content/images.ts.
 * - Com `src`: next/image preenchendo um contêiner de proporção fixa (sem layout shift).
 * - Sem `src`: placeholder do Figma (fundo surface-container-high, ícone e descrição).
 * Proporção: a do celular até lg, a do desktop de lg para cima. Para ajustar a faixa
 * intermediária, passe por className (ex.: "md:aspect-[2/1]").
 */
export function ImageSlot({ id, className }: ImageSlotProps) {
  const slot = images[id];
  const style = {
    "--slot-ratio": slot.aspectRatio,
    "--slot-ratio-mobile": slot.aspectRatioMobile ?? slot.aspectRatio,
  } as CSSProperties;
  const box = cn(
    "relative aspect-(--slot-ratio-mobile) overflow-hidden rounded lg:aspect-(--slot-ratio)",
    className,
  );

  if (slot.src) {
    return (
      <div style={style} className={box}>
        <Image
          src={slot.src}
          alt={slot.alt}
          fill
          sizes={slot.sizes}
          preload={slot.priority}
          className="object-cover"
          style={slot.position ? { objectPosition: slot.position } : undefined}
        />
      </div>
    );
  }

  return (
    <div
      style={style}
      role="img"
      aria-label={slot.alt}
      className={cn(
        box,
        "flex items-center justify-center bg-surface-container-high p-4",
      )}
    >
      <div
        aria-hidden="true"
        className="flex flex-col items-center gap-2 text-center text-body-sm text-on-surface-variant"
      >
        <Icon name="image" className="size-8" />
        <span>{slot.description}</span>
      </div>
    </div>
  );
}
