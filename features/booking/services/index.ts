import "server-only";

import type { AvailabilityProvider } from "./availability";
import type { BookingProvider, CoverageProvider } from "./booking";
import { googleAvailability, googleBooking, googleCoverage } from "./google";
import { mockServices } from "./mock";

type Services = {
  availability: AvailabilityProvider;
  booking: BookingProvider;
  coverage: CoverageProvider;
};

/* BOOKING_PROVIDER=mock (padrão) | google. Só o servidor chama isto. */
export function getServices(): Services {
  if (process.env.BOOKING_PROVIDER === "google") {
    return { availability: googleAvailability, booking: googleBooking, coverage: googleCoverage };
  }
  return mockServices;
}
