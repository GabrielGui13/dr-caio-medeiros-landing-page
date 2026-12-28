"use client";

import Image from "next/image";
import * as React from "react";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type PhotoZoomProps = {
  /** Foto pequena já renderizada no servidor (ex.: <ImageSlot />) */
  children: React.ReactNode;
  /** Foto ampliada: recebe só src e alt, para não levar o registro de fotos ao navegador */
  src: string;
  alt: string;
  className?: string;
};

/*
 * Foto pequena que abre grande ao tocar (janela nativa <dialog>: Esc, botão Fechar ou toque fora
 * fecham, e o foco volta para a foto). O alt da vaga vira a legenda da foto ampliada.
 */
export function PhotoZoom({ children, src, alt, className }: PhotoZoomProps) {
  const ref = React.useRef<HTMLDialogElement>(null);
  const slot = { src, alt };

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className={cn("group relative block cursor-zoom-in rounded", className)}
      >
        {children}
        <span className="absolute right-2 bottom-2 flex size-10 items-center justify-center rounded bg-primary/85 text-on-primary">
          <Icon name="search" className="size-5" />
        </span>
        <span className="sr-only">Ampliar a foto: {slot.alt}</span>
      </button>
      <dialog
        ref={ref}
        aria-label={slot.alt}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/85"
      >
        <figure className="flex w-[min(92vw,1200px)] flex-col gap-3">
          <div className="relative h-[min(78vh,800px)] w-full">
            <Image src={slot.src} alt={slot.alt} fill sizes="92vw" className="object-contain" />
          </div>
          <figcaption className="flex items-start justify-between gap-4 text-body-md text-white">
            <span>{slot.alt}</span>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="inline-flex min-h-14 shrink-0 items-center gap-2 rounded bg-primary-fixed px-5 text-label-lg text-primary outline-primary-fixed"
            >
              <Icon name="close" />
              Fechar
            </button>
          </figcaption>
        </figure>
      </dialog>
    </>
  );
}
