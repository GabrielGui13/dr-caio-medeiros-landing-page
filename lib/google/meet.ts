import "server-only";

/*
 * Google Meet. NÃO implementado: só o contrato.
 *
 * TODO: criar o evento (lib/google/calendar.ts) com `conferenceData.createRequest`
 * (conferenceSolutionKey.type = "hangoutsMeet", requestId único) e `conferenceDataVersion=1`
 * em events.insert; ler o link em `hangoutLink` ou `conferenceData.entryPoints`.
 * Conta de serviço exige delegação de domínio (Workspace); senão, OAuth com a conta do médico.
 */
export async function createMeetLink(date: string, time: string): Promise<string> {
  throw new Error(
    `lib/google/meet.ts: createMeetLink(${date} ${time}) ainda não foi implementado. Use BOOKING_PROVIDER=mock ou implemente a integração (veja o TODO).`,
  );
}
