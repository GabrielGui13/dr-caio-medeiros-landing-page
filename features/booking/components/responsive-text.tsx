/* O Figma tem textos mais curtos no celular: mostra um ou outro (o oculto some também para leitor de tela) */
export function ResponsiveText({ desktop, mobile }: { desktop: string; mobile: string }) {
  if (desktop === mobile) return <>{desktop}</>;
  return (
    <>
      <span className="md:hidden">{mobile}</span>
      <span className="hidden md:inline">{desktop}</span>
    </>
  );
}
