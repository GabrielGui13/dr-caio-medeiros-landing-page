import type { Metadata } from "next";

import { routes } from "@/config/navigation";
import { bookingContent as c } from "@/content/booking";
import { ScheduleStep } from "@/features/booking/components/schedule-step";

export const metadata: Metadata = {
  title: c.seo.schedule.title,
  description: c.seo.schedule.description,
  alternates: { canonical: routes.bookingSchedule },
  robots: { index: false },
};

export default function BookingSchedulePage() {
  return <ScheduleStep />;
}
