import type { Metadata } from "next";

import { routes } from "@/config/navigation";
import { bookingContent as c } from "@/content/booking";
import { ConfirmationStep } from "@/features/booking/components/confirmation-step";

export const metadata: Metadata = {
  title: c.seo.confirmation.title,
  description: c.seo.confirmation.description,
  alternates: { canonical: routes.bookingConfirmation },
  openGraph: { title: c.seo.confirmation.title, description: c.seo.confirmation.description, url: routes.bookingConfirmation },
  robots: { index: false },
};

export default function BookingConfirmationPage() {
  return <ConfirmationStep />;
}
