import "server-only";

import { JWT, OAuth2Client } from "google-auth-library";
import { z } from "zod";

/*
 * Autenticação no Google (só no servidor). Dois modos, escolhidos pelas variáveis presentes:
 *
 *  - OAuth (conta Google do médico, Gmail ou Workspace) — recomendado:
 *      GOOGLE_OAUTH_CLIENT_ID, GOOGLE_OAUTH_CLIENT_SECRET, GOOGLE_OAUTH_REFRESH_TOKEN
 *    O refresh token sai de `yarn google:auth` (scripts/google-auth.mjs).
 *
 *  - Conta de serviço (só Google Workspace, para criar o Meet):
 *      GOOGLE_CLIENT_EMAIL, GOOGLE_PRIVATE_KEY e, para o Meet, GOOGLE_IMPERSONATE_USER
 *      (e-mail do médico, com delegação em todo o domínio liberada no Admin do Workspace).
 *
 * Em ambos: GOOGLE_CALENDAR_ID (a agenda onde as consultas entram; "primary" = a principal).
 * Passo a passo em docs/google-agenda.md.
 */

export const GOOGLE_SCOPES = [
  "https://www.googleapis.com/auth/calendar.events",
  "https://www.googleapis.com/auth/calendar.freebusy",
] as const;

const filled = z.string().trim().min(1);

const oauthEnv = z.object({
  GOOGLE_OAUTH_CLIENT_ID: filled,
  GOOGLE_OAUTH_CLIENT_SECRET: filled,
  GOOGLE_OAUTH_REFRESH_TOKEN: filled,
});

const serviceAccountEnv = z.object({
  GOOGLE_CLIENT_EMAIL: filled,
  GOOGLE_PRIVATE_KEY: filled,
  GOOGLE_IMPERSONATE_USER: z.string().trim().optional(),
});

const calendarEnv = z.object({
  GOOGLE_CALENDAR_ID: filled,
  /** "false" desliga o convite por e-mail para quem agendou (padrão: ligado) */
  GOOGLE_SEND_INVITES: z.enum(["true", "false"]).optional(),
});

export class GoogleConfigError extends Error {
  constructor(message: string) {
    super(`Integração com o Google mal configurada: ${message} Veja docs/google-agenda.md.`);
    this.name = "GoogleConfigError";
  }
}

type Client = { getAccessToken(): Promise<{ token?: string | null }> };

/* fetch nativo do Node (em vez do node-fetch padrão da biblioteca): um só cliente HTTP no servidor */
const transporterOptions = {
  fetchImplementation: (input: string | URL | Request, init?: RequestInit) => globalThis.fetch(input, init),
};

let client: Client | undefined;

function createClient(): Client {
  const env = process.env;
  if (env.GOOGLE_OAUTH_REFRESH_TOKEN) {
    const parsed = oauthEnv.safeParse(env);
    if (!parsed.success) {
      throw new GoogleConfigError("faltam GOOGLE_OAUTH_CLIENT_ID e/ou GOOGLE_OAUTH_CLIENT_SECRET.");
    }
    const oauth = new OAuth2Client({
      clientId: parsed.data.GOOGLE_OAUTH_CLIENT_ID,
      clientSecret: parsed.data.GOOGLE_OAUTH_CLIENT_SECRET,
      transporterOptions,
    });
    oauth.setCredentials({ refresh_token: parsed.data.GOOGLE_OAUTH_REFRESH_TOKEN });
    return oauth;
  }

  const parsed = serviceAccountEnv.safeParse(env);
  if (!parsed.success) {
    throw new GoogleConfigError(
      "defina GOOGLE_OAUTH_REFRESH_TOKEN (com client id/secret) ou GOOGLE_CLIENT_EMAIL + GOOGLE_PRIVATE_KEY.",
    );
  }
  return new JWT({
    email: parsed.data.GOOGLE_CLIENT_EMAIL,
    // Na hospedagem a chave costuma vir numa linha só, com "\n" literais
    key: parsed.data.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
    scopes: [...GOOGLE_SCOPES],
    subject: parsed.data.GOOGLE_IMPERSONATE_USER || undefined,
    transporterOptions,
  });
}

/** Token de acesso válido (a biblioteca guarda em cache e renova sozinha) */
export async function getAccessToken(): Promise<string> {
  client ??= createClient();
  const { token } = await client.getAccessToken();
  if (!token) throw new GoogleConfigError("o Google não devolveu um token de acesso.");
  return token;
}

/** Agenda usada e se o paciente recebe convite por e-mail */
export function getCalendarSettings() {
  const parsed = calendarEnv.safeParse(process.env);
  if (!parsed.success) throw new GoogleConfigError("defina GOOGLE_CALENDAR_ID.");
  return {
    calendarId: parsed.data.GOOGLE_CALENDAR_ID,
    // Ligado por padrão: quem agendou entra como convidado e recebe o convite (com o Meet)
    sendInvites: parsed.data.GOOGLE_SEND_INVITES !== "false",
  };
}
