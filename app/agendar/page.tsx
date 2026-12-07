import type { Metadata } from "next";

import { routes } from "@/config/navigation";
import { bookingContent as c } from "@/content/booking";
import { TypeStep } from "@/features/booking/components/type-step";

export const metadata: Metadata = {
  title: c.seo.type.title,
  description: c.seo.type.description,
  alternates: { canonical: routes.booking },
  openGraph: { title: c.seo.type.title, description: c.seo.type.description, url: routes.booking },
};

export default function BookingTypePage() {
  return <TypeStep />;
}
