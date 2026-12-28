import { layoutContent } from "@/content/layout";

/* "Pular para o conteúdo": aparece só com o foco do teclado */
export function SkipLink() {
  return (
    <a
      href="#conteudo"
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-primary focus:px-6 focus:py-4 focus:text-label-lg focus:text-on-primary"
    >
      {layoutContent.skipLink}
    </a>
  );
}
