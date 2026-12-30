// Confere a configuração do Google sem abrir o site.
// Uso: yarn google:check            -> autentica e lê os horários ocupados dos próximos 7 dias
//      yarn google:check --meet     -> também cria e apaga um evento de teste com Google Meet
// Lê as variáveis do .env.local (mesmas do site). Passo a passo em docs/google-agenda.md.
import { randomUUID } from "node:crypto";

import { JWT, OAuth2Client } from "google-auth-library";

const SCOPES = [
  "https://www.googleapis.com/auth/calendar.events",
  "https://www.googleapis.com/auth/calendar.freebusy",
];
const API = "https://www.googleapis.com/calendar/v3";
const env = process.env;

function fail(message) {
  console.error(`✗ ${message}`);
  process.exit(1);
}

function client() {
  if (env.GOOGLE_OAUTH_REFRESH_TOKEN) {
    if (!env.GOOGLE_OAUTH_CLIENT_ID || !env.GOOGLE_OAUTH_CLIENT_SECRET) {
      fail("Faltam GOOGLE_OAUTH_CLIENT_ID e/ou GOOGLE_OAUTH_CLIENT_SECRET.");
    }
    const c = new OAuth2Client({ clientId: env.GOOGLE_OAUTH_CLIENT_ID, clientSecret: env.GOOGLE_OAUTH_CLIENT_SECRET });
    c.setCredentials({ refresh_token: env.GOOGLE_OAUTH_REFRESH_TOKEN });
    console.log("• Modo: OAuth (conta do médico)");
    return c;
  }
  if (env.GOOGLE_CLIENT_EMAIL && env.GOOGLE_PRIVATE_KEY) {
    console.log(`• Modo: conta de serviço${env.GOOGLE_IMPERSONATE_USER ? ` agindo como ${env.GOOGLE_IMPERSONATE_USER}` : ""}`);
    return new JWT({
      email: env.GOOGLE_CLIENT_EMAIL,
      key: env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      scopes: SCOPES,
      subject: env.GOOGLE_IMPERSONATE_USER || undefined,
    });
  }
  return fail("Nenhuma credencial encontrada. Defina as variáveis GOOGLE_* no .env.local.");
}

async function call(token, method, path, body) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) fail(`${method} ${path.split("?")[0]} respondeu ${res.status}: ${text.slice(0, 400)}`);
  return text ? JSON.parse(text) : {};
}

const calendarId = env.GOOGLE_CALENDAR_ID || fail("Defina GOOGLE_CALENDAR_ID (\"primary\" = agenda principal).");
const { token } = await client()
  .getAccessToken()
  .catch((error) => fail(`Autenticação recusada: ${error.message}`));
console.log("✓ Autenticado no Google");

const now = new Date();
const week = new Date(now.getTime() + 7 * 86_400_000);
const fb = await call(token, "POST", "/freeBusy", {
  timeMin: now.toISOString(),
  timeMax: week.toISOString(),
  items: [{ id: calendarId }],
});
const cal = fb.calendars?.[calendarId];
if (!cal || cal.errors?.length) {
  fail(`Sem acesso à agenda "${calendarId}" (${JSON.stringify(cal?.errors ?? "não encontrada")}). Ela foi compartilhada com essa conta?`);
}
console.log(`✓ Agenda "${calendarId}" acessível: ${cal.busy.length} período(s) ocupado(s) nos próximos 7 dias`);

if (process.argv.includes("--meet")) {
  const start = new Date(now.getTime() + 30 * 86_400_000);
  const end = new Date(start.getTime() + 15 * 60_000);
  const path = `/calendars/${encodeURIComponent(calendarId)}/events`;
  const event = await call(token, "POST", `${path}?conferenceDataVersion=1&sendUpdates=none`, {
    summary: "Teste do site (pode apagar)",
    start: { dateTime: start.toISOString() },
    end: { dateTime: end.toISOString() },
    conferenceData: { createRequest: { requestId: randomUUID(), conferenceSolutionKey: { type: "hangoutsMeet" } } },
  });
  const link = event.hangoutLink ?? event.conferenceData?.entryPoints?.find((e) => e.entryPointType === "video")?.uri;
  await call(token, "DELETE", `${path}/${encodeURIComponent(event.id)}?sendUpdates=none`);
  if (!link) fail("Evento criado, mas sem link do Meet. Com conta de serviço, é preciso Google Workspace + GOOGLE_IMPERSONATE_USER.");
  console.log(`✓ Google Meet funcionando (evento de teste criado e apagado; link era ${link})`);
}

console.log("\nTudo certo. Com BOOKING_PROVIDER=google o site passa a usar esta agenda.");
