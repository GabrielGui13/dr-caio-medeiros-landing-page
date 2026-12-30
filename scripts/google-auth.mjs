// Gera o GOOGLE_OAUTH_REFRESH_TOKEN fazendo login com a conta Google do médico.
// Uso: yarn google:auth   (lê GOOGLE_OAUTH_CLIENT_ID e GOOGLE_OAUTH_CLIENT_SECRET do .env.local)
// O cliente OAuth precisa ser do tipo "App para computador" (Desktop). Passo a passo em docs/google-agenda.md.
import { createServer } from "node:http";

import { OAuth2Client } from "google-auth-library";

const SCOPES = [
  "https://www.googleapis.com/auth/calendar.events",
  "https://www.googleapis.com/auth/calendar.freebusy",
];

const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID;
const clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET;
if (!clientId || !clientSecret) {
  console.error("Defina GOOGLE_OAUTH_CLIENT_ID e GOOGLE_OAUTH_CLIENT_SECRET no .env.local antes de rodar.");
  process.exit(1);
}

const server = createServer();
server.listen(0, "127.0.0.1", () => {
  const { port } = server.address();
  const redirectUri = `http://127.0.0.1:${port}`;
  const client = new OAuth2Client({ clientId, clientSecret, redirectUri });
  const url = client.generateAuthUrl({
    access_type: "offline",
    prompt: "consent", // garante que o Google devolva o refresh token
    scope: SCOPES,
  });

  console.log("\n1. Abra este link e entre com a conta Google do médico (a dona da agenda):\n");
  console.log(url);
  console.log("\n2. Autorize o acesso. Esta janela continua quando o navegador voltar.\n");

  server.on("request", async (req, res) => {
    const params = new URL(req.url ?? "/", redirectUri).searchParams;
    const code = params.get("code");
    if (!code) {
      res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" }).end("Sem código de autorização.");
      if (params.get("error")) {
        console.error(`O Google recusou: ${params.get("error")}`);
        server.close();
        process.exitCode = 1;
      }
      return;
    }
    try {
      const { tokens } = await client.getToken(code);
      res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" }).end("Pronto! Pode fechar esta aba e voltar ao terminal.");
      if (!tokens.refresh_token) {
        console.error("O Google não devolveu refresh token. Remova o acesso do app em https://myaccount.google.com/permissions e rode de novo.");
        process.exitCode = 1;
      } else {
        console.log("3. Coloque esta linha no .env.local e nas variáveis da hospedagem (é um segredo, não compartilhe):\n");
        console.log(`GOOGLE_OAUTH_REFRESH_TOKEN=${tokens.refresh_token}\n`);
      }
    } catch (error) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" }).end("Falhou. Veja o terminal.");
      console.error("Não foi possível trocar o código pelo token:", error instanceof Error ? error.message : error);
      process.exitCode = 1;
    } finally {
      server.close();
    }
  });
});
