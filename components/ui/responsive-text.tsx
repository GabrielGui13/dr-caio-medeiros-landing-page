/* Texto com uma versão por breakpoint (o Figma tem textos mais curtos no celular) */
export type ResponsiveCopy = { readonly desktop: string; readonly mobile: string };

/* Mostra uma versão ou a outra; a oculta fica com display:none, então o leitor de tela lê só uma */
export function ResponsiveText({ desktop, mobile }: ResponsiveCopy) {
  if (desktop === mobile) return <>{desktop}</>;
  return (
    <>
      <span className="md:hidden">{mobile}</span>
      <span className="hidden md:inline">{desktop}</span>
    </>
  );
}

/* Texto que pode ser só uma string (igual nos dois tamanhos) ou ter versão curta para o celular */
export type Copy = string | ResponsiveCopy;

export function CopyText({ children }: { children: Copy }) {
  return typeof children === "string" ? <>{children}</> : <ResponsiveText {...children} />;
}
