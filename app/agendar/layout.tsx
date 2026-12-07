import { BookingShell } from "@/components/layout/booking-shell";
import { BookingProvider } from "@/features/booking/context/BookingProvider";

/* Fluxo de agendamento: cabeçalho próprio (sem rodapé) e estado compartilhado entre as etapas */
export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return (
    <BookingShell>
      <BookingProvider>{children}</BookingProvider>
    </BookingShell>
  );
}
