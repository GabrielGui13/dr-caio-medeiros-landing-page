/* Miolo das páginas 404 e de erro: um <h1>, texto e ações (Button asChild) */
export function StatusPage({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto flex max-w-[1440px] flex-col items-start gap-6 px-6 py-16 md:px-8 lg:px-24 lg:py-24">
      <h1 className="text-display-mobile text-primary xl:text-display">{title}</h1>
      <p className="max-w-[640px] text-body-md text-on-surface-variant lg:text-body-lg">
        {text}
      </p>
      <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:flex-wrap">
        {children}
      </div>
    </section>
  );
}
