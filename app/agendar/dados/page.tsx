import type { Metadata } from "next";

import { routes } from "@/config/navigation";
import { bookingContent as c } from "@/content/booking";
import { DetailsStep } from "@/features/booking/components/details-step";

export const metadata: Metadata = {
  title: c.seo.details.title,
  description: c.seo.details.description,
  alternates: { canonical: routes.bookingDetails },
  openGraph: { title: c.seo.details.title, description: c.seo.details.description, url: routes.bookingDetails },
  robots: { index: false },
};

export default function BookingDetailsPage() {
  return <DetailsStep />;
}
