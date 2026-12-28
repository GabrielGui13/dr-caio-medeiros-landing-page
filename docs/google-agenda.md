# Agendamento com Google Agenda e Google Meet

Com `BOOKING_PROVIDER=google`, o site passa a usar a agenda real do Dr. Caio:

- **Horários livres** = a grade de atendimento (`config/schedule.ts`) menos tudo o que já está
  marcado no Google Agenda dele. Qualquer compromisso (consulta, viagem, evento pessoal) bloqueia o
  horário. Para bloquear um dia, basta criar um evento de dia inteiro.
- **Ao agendar**, a consulta vira um evento na agenda:
  - **Por vídeo:** evento confirmado, com sala do Google Meet criada na hora. O link aparece na tela de
    confirmação e chega por e-mail: quem agendou (o paciente ou o familiar) entra como convidado.
    Todos os dados do paciente, o motivo (se autorizado) e o valor ficam na descrição do evento.
  - **Em casa:** evento **amarelo, "[A confirmar]"**, marcado como provisório. O horário já fica
    reservado. O médico confirma com o paciente pelo WhatsApp e então edita o evento (tira o
    "[A confirmar]" do título e muda a cor, se quiser). Para recusar, é só apagar o evento.
  - A descrição do evento traz tudo: paciente, nascimento, celular, e-mail, endereço, quem agendou
    (familiar) e o motivo (só se o paciente autorizou o uso do dado de saúde).
- **Cancelar ou remarcar:** apague ou mova o evento no Google Agenda; o horário volta a aparecer no site.

Envio automático de mensagens pelo WhatsApp ainda **não** faz parte da integração: o médico responde
manualmente.

---

## Configuração (uma vez, cerca de 15 minutos)

Há dois jeitos de autenticar. Use a **opção A**, a não ser que o médico tenha Google Workspace e
você prefira conta de serviço.

### Opção A — OAuth com a conta Google do médico (Gmail ou Workspace)

1. **Projeto no Google Cloud.** Entre em <https://console.cloud.google.com/> (de preferência com a
   conta do médico ou uma conta da clínica) e crie um projeto, por exemplo "Site Dr Caio".
2. **Ative a API.** Em *APIs e serviços → Biblioteca*, procure **Google Calendar API** e clique em
   *Ativar*. (O Meet é criado pela própria API da Agenda; não precisa ativar outra.)
3. **Tela de consentimento OAuth** (*APIs e serviços → Tela de consentimento OAuth*, ou *Google Auth
   Platform*):
   - Tipo de usuário: **Externo** (Gmail) ou **Interno** (Workspace).
   - Nome do app ("Site Dr. Caio"), e-mail de suporte e e-mail de contato.
   - Em *Público-alvo / Usuários de teste*, adicione o e-mail do médico.
   - **Publique o app** (*Publicar app → Em produção*). Em modo "Teste" o Google invalida o acesso a
     cada 7 dias. Não é preciso passar pela verificação do Google: como só o médico faz login, na hora
     de autorizar ele verá "O Google não verificou este app" → *Avançado* → *Acessar Site Dr. Caio*.
4. **Credencial.** Em *Credenciais → Criar credenciais → ID do cliente OAuth*, escolha o tipo
   **App para computador** (Desktop). Copie o *ID do cliente* e a *chave secreta*.
5. **`.env.local`** na raiz do projeto (copie de `.env.example`):

   ```bash
   GOOGLE_OAUTH_CLIENT_ID=…apps.googleusercontent.com
   GOOGLE_OAUTH_CLIENT_SECRET=…
   GOOGLE_CALENDAR_ID=primary
   ```

6. **Login do médico.** Rode `yarn google:auth`, abra o link que aparece, entre com a conta do médico e
   autorize. O terminal mostra a linha `GOOGLE_OAUTH_REFRESH_TOKEN=…`: copie para o `.env.local`.
   (Pode ser feito no computador de qualquer pessoa, com o médico digitando a senha dele.)
7. **Teste.** `yarn google:check` confere o acesso à agenda; `yarn google:check --meet` também cria e
   apaga um evento de teste com Meet.
8. **Ligue no site.** `BOOKING_PROVIDER=google` no `.env.local` (para testar com `yarn dev`) e,
   principalmente, **nas variáveis de ambiente da hospedagem** (Vercel: *Settings → Environment
   Variables*), com todas as `GOOGLE_*` acima. Faça um novo deploy.

### Opção B — Conta de serviço (somente Google Workspace)

Conta de serviço consegue ler a agenda e criar eventos, mas **só cria sala do Meet** se agir em nome do
médico, o que exige Google Workspace com delegação em todo o domínio.

1. Passos 1 e 2 da opção A.
2. *Credenciais → Criar credenciais → Conta de serviço*. Depois, em *Chaves → Adicionar chave → JSON*.
3. No Admin do Workspace (*Segurança → Controles de acesso e dados → Controles de API → Delegação em
   todo o domínio*), autorize o *ID do cliente* da conta de serviço com os escopos:
   `https://www.googleapis.com/auth/calendar.events,https://www.googleapis.com/auth/calendar.freebusy`
4. Variáveis (do arquivo JSON):

   ```bash
   GOOGLE_CLIENT_EMAIL=…@….iam.gserviceaccount.com
   GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n…\n-----END PRIVATE KEY-----\n"
   GOOGLE_IMPERSONATE_USER=email-do-medico@dominio.com.br
   GOOGLE_CALENDAR_ID=primary
   ```

5. Passos 7 e 8 da opção A.

---

## Ajustes do dia a dia

| O quê | Onde |
| --- | --- |
| Dias da semana, horários de manhã e tarde, duração de cada tipo, folga de deslocamento, antecedência mínima e quantos meses à frente | `config/schedule.ts` |
| Bairros e CEPs atendidos em casa | `config/service-area.ts` |
| Qual agenda usar (outra que não a principal) | `GOOGLE_CALENDAR_ID` (*Configurações da agenda → Integrar agenda → ID da agenda*) |
| Não enviar convite por e-mail para quem agendou | `GOOGLE_SEND_INVITES=false` (padrão: envia) |
| Valores das consultas e feriados locais | `config/pricing.ts` |
| Dias e horários oferecidos | `config/schedule.ts` |

Se usar uma agenda separada só para as consultas, lembre que **só ela** bloqueia horários: compromissos
da agenda pessoal deixam de contar.

## Segurança

- As credenciais ficam só em variáveis de ambiente (nunca no código nem no Git; `.env.local` é ignorado).
- O navegador nunca fala com o Google: a disponibilidade passa por `/api/availability` e o
  agendamento por uma Server Action, ambos no servidor.
- Para cortar o acesso a qualquer momento: <https://myaccount.google.com/permissions> → remover o app
  (opção A) ou apagar a chave da conta de serviço (opção B).

## Problemas comuns

| Sintoma | Causa provável |
| --- | --- |
| Calendário do site mostra "Agenda indisponível" | Variável faltando ou errada: veja o log do servidor (a mensagem diz qual) e rode `yarn google:check`. |
| `invalid_grant` depois de alguns dias | App ainda em modo "Teste" (passo 3) ou acesso revogado: publique o app e rode `yarn google:auth` de novo. |
| `notFound` na agenda | `GOOGLE_CALENDAR_ID` errado ou a agenda não pertence/não foi compartilhada com a conta usada. |
| Consulta por vídeo sem link | Conta de serviço sem Workspace/delegação. O evento é criado mesmo assim e o site avisa que o médico envia o link. |

## Desenvolvimento

- `BOOKING_PROVIDER=mock` (padrão) usa dados de exemplo e não chama o Google.
- Código: `lib/google/` (autenticação, Agenda, Meet), `features/booking/services/google.ts` (regras) e
  `features/booking/services/slots.ts` (cálculo dos horários, coberto por `yarn test`).
