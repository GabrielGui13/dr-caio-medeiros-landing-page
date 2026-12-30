import "server-only";

import { randomUUID } from "node:crypto";

import { getEvent, type CalendarEvent } from "./calendar";

/*
 * Google Meet: a sala é criada junto do evento da agenda (events.insert com
 * conferenceData.createRequest e conferenceDataVersion=1). Não há API separada a chamar.
 * Com conta de serviço, só funciona no Google Workspace com GOOGLE_IMPERSONATE_USER.
 */

/** Pedido de sala do Meet para colocar em `conferenceData` do evento */
export function meetConferenceRequest() {
  return {
    createRequest: {
      requestId: randomUUID(),
      conferenceSolutionKey: { type: "hangoutsMeet" },
    },
  };
}

/** Link da chamada no evento, se já existir */
export function meetLinkFromEvent(event: CalendarEvent): string | undefined {
  return (
    event.hangoutLink ??
    event.conferenceData?.entryPoints?.find((e) => e.entryPointType === "video")?.uri
  );
}

/**
 * Link da chamada; se o Google ainda estiver criando a sala ("pending"), consulta de novo
 * algumas vezes. Erro se a sala não puder ser criada.
 */
export async function resolveMeetLink(event: CalendarEvent, attempts = 4): Promise<string> {
  let current = event;
  for (let i = 0; i <= attempts; i++) {
    const link = meetLinkFromEvent(current);
    if (link) return link;
    const status = current.conferenceData?.createRequest?.status?.statusCode;
    if (status === "failure") break;
    await new Promise((resolve) => setTimeout(resolve, 500 * (i + 1)));
    current = await getEvent(event.id);
  }
  throw new Error(
    `Google Meet: a sala não foi criada para o evento ${event.id}. Com conta de serviço, é preciso Google Workspace e GOOGLE_IMPERSONATE_USER.`,
  );
}
