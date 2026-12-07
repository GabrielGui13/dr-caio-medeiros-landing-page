import { Header } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";

/*
 * Moldura do fluxo de agendamento (`app/agendar/layout.tsx`): Header variante "Agendamento" e <main>.
 * Sem rodapé, sem WhatsApp flutuante e sem barra de ações (Figma 22:614 / 26:463).
 */
export function BookingShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipLink />
      <Header variant="booking" />
      <main id="conteudo" className="flex-1" tabIndex={-1}>
        {children}
      </main>
    </>
  );
}
