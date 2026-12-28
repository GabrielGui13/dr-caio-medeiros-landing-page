import { BookingFrame } from "@/features/booking/components/booking-frame";
import { bookingContent as c } from "@/content/booking";

/* Visual de carregamento do fluxo (mesma moldura, blocos em cinza) */
export default function BookingLoading() {
  const bar = "rounded bg-surface-container-high motion-safe:animate-pulse";
  return (
    <BookingFrame step={1}>
      <div role="status" className="flex flex-col gap-8">
        <span className="sr-only">{c.loading}</span>
        <div aria-hidden className="flex flex-col gap-3">
          <div className={`${bar} h-5 w-64`} />
          <div className="flex gap-2">
            <div className={`${bar} h-2 flex-1`} />
            <div className={`${bar} h-2 flex-1`} />
            <div className={`${bar} h-2 flex-1`} />
          </div>
        </div>
        <div aria-hidden className={`${bar} h-10 w-3/4`} />
        <div aria-hidden className="flex flex-col gap-4">
          <div className={`${bar} h-24`} />
          <div className={`${bar} h-24`} />
        </div>
      </div>
    </BookingFrame>
  );
}
