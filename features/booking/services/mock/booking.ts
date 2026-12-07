import type { BookingProvider } from "../booking";
import type { BookingResult } from "../../types";
import { MOCK_LATENCY, wait } from "./data";

export const mockBooking: BookingProvider = {
  async createBooking(input) {
    await wait(MOCK_LATENCY.booking);
    const { details } = input;
    const other = details.who === "other";
    const id = `mock-${input.date}-${input.time.replace(":", "")}`;
    const result: BookingResult = {
      id,
      status: input.type === "home" ? "pending_confirmation" : "confirmed",
      // Link de exemplo: o do Google Meet real vem de lib/google/meet.ts
      meetLink: input.type === "video" ? "https://meet.google.com/abc-defg-hij" : undefined,
      createdAt: new Date().toISOString(),
      summary: {
        type: input.type,
        date: input.date,
        time: input.time,
        address: details.address,
        neighborhood: input.neighborhood,
        patientName: details.patientName,
        requesterName: other ? details.requesterName : undefined,
        relationship: other ? details.relationship : undefined,
      },
    };
    return result;
  },
};
