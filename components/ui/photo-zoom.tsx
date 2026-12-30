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
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/95"
      >
        {/* A foto no tamanho dela (sem faixas vazias), com a legenda e o Fechar logo abaixo, centralizados */}
        <figure className="flex flex-col items-center gap-4">
          <Image
            src={slot.src}
            alt={slot.alt}
            width={1600}
            height={1600}
            sizes="92vw"
            className="h-auto max-h-[70vh] w-auto max-w-[92vw] rounded object-contain"
          />
          <figcaption className="max-w-[min(92vw,640px)] text-center text-body-md text-white">{slot.alt}</figcaption>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="inline-flex min-h-14 items-center gap-2 rounded bg-primary-fixed px-6 text-label-lg text-primary outline-primary-fixed"
          >
            <Icon name="close" />
            Fechar
          </button>
        </figure>
      </dialog>
    </>
  );
}
