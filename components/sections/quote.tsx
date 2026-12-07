type QuoteProps = {
  /** Texto da citação (sem aspas: elas vêm do componente) */
  children: React.ReactNode;
  /** Autoria, ex.: "— Dr. Caio Medeiros" */
  cite: string;
};

/* Citação em faixa azul-marinho */
export function Quote({ children, cite }: QuoteProps) {
  return (
    <section aria-label="Citação" className="bg-primary">
      <figure className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 py-12 md:gap-6 md:px-8 lg:px-24 lg:py-24">
        <blockquote className="text-headline-lg-mobile text-on-primary md:text-display-mobile lg:text-display">
          <p>“{children}”</p>
        </blockquote>
        <figcaption className="text-body-md text-primary-fixed lg:text-body-lg">
          {cite}
        </figcaption>
      </figure>
    </section>
  );
}
