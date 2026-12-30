# Site do Dr. Caio Medeiros

Site institucional (Início, Sobre, Serviços, Contato) e fluxo de agendamento online.
Next.js 16 (App Router), React 19, Tailwind v4, TypeScript. Design no Figma
("Design System — Dr. Caio"); a vitrine dos componentes fica em `/design-system`.

## Rodar

```bash
yarn install
yarn dev          # http://localhost:3000
yarn lint && yarn typecheck && yarn test && yarn build   # antes de subir qualquer mudança
```

Copie `.env.example` para `.env.local` se precisar mudar alguma variável (hoje nenhuma é obrigatória).

---

## Onde mexer em cada informação

Nenhum texto, preço ou contato fica dentro dos componentes: tudo está nos arquivos abaixo.
Os valores entre colchetes (`[ano]`, `[Definir]`…) e os zeros (`R$ 000`, `(00) 00000-0000`) são
provisórios e precisam ser trocados pelos dados reais.

### Dados do médico e contatos — `config/site.ts`

| O quê | Campo | Hoje |
| --- | --- | --- |
| CRM | `crm` | `CRM/UF 00000` |
| Telefone (exibido e link de ligar) | `phone` e `phoneHref` | `(00) 0000-0000` / `tel:+550000000000` |
| WhatsApp (exibido) | `whatsapp` | `(00) 00000-0000` |
| WhatsApp (número dos links) | `whatsappNumber` — só dígitos, com 55 e DDD | `550000000000` |
| E-mail | `email` | `contato@exemplo.com.br` |
| Preço de cada forma de atendimento | `services.home.price`, `services.video.price`, `services.clinic.price` | `R$ 000` |
| Faixa de preço (Google) | `schema.priceRange` | `R$ 000` |
| Região atendida em casa | `serviceArea.label` e `serviceArea.cities` | `Cidade/UF` |
| Horário mostrado no rodapé | `hours` | "Domicílio e vídeo: horário combinado" |
| Ano do rodapé | `year` | `2026` |
| Endereço, mapa e horário do consultório | `address`, `mapsUrl`, `clinicHours` | só aparecem com o consultório ligado (abaixo) |

Os preços daqui já alimentam Início, Serviços e o agendamento.

### Textos de cada página — `content/`

| Arquivo | Página | Provisórios a preencher |
| --- | --- | --- |
| `content/home.ts` | Início | — |
| `content/about.ts` | Sobre | Formação: `[ano]`, `[Instituição]`, `[Organização militar]`; confirmar a citação "cuidar da alma" |
| `content/services.ts` | Serviços | `[bairros/região]`; duração ("Cerca de 60/40/50 min"); formas de pagamento; plano de saúde e reembolso (`[Definir…]`); resposta "Quais bairros…" nas dúvidas |
| `content/contact.ts` | Contato | `[faixa de horário]` / `[faixa]` dos horários de atendimento |
| `content/booking.ts` | Agendamento | Prazo de confirmação `[2 horas úteis]`; formas de pagamento (`payment` e `values.payment`) |
| `content/privacy.ts` | Política de Privacidade | Texto-modelo da LGPD: revisar com o Dr. Caio; `[data]`, `[prazo]`, `[Serviço de hospedagem do site]` |
| `content/layout.ts` | Cabeçalho, rodapé, 404 e erro | — |
| `content/seo.ts` | Título e descrição padrão para Google e redes sociais | — |

> As formas de pagamento aparecem em dois lugares: `content/services.ts` (tabela de Serviços) e
> `content/booking.ts` (etapa 1 e confirmação). Ao mudar, atualize os dois.

Vários textos têm duas versões, `{ desktop, mobile }`: no celular o Figma usa frases mais curtas.
Mude as duas.

### Fotos — `public/images/` + `content/images.ts`

A lista das vagas (nome do arquivo, proporção e tamanho mínimo) está em
[`public/images/README.md`](public/images/README.md). Para cada foto:

1. salve em `public/images/<página>/<id>.jpg`;
2. em `content/images.ts`, na vaga correspondente, preencha `src: "/images/<página>/<id>.jpg"` e revise o `alt`.

Sem `src`, o site mostra o espaço cinza com a descrição da foto.

### Domínio — variável `NEXT_PUBLIC_SITE_URL`

Quando o domínio for comprado, defina `NEXT_PUBLIC_SITE_URL=https://www.seudominio.com.br` no
servidor de hospedagem (ou em `.env.local`). Ele é usado no sitemap, nos links canônicos e nas
prévias de redes sociais. Hoje o padrão é `https://www.exemplo.com.br` (em `config/site.ts`).

### Funcionalidades ligar/desligar — `config/features.ts`

| Chave | Hoje | O que faz |
| --- | --- | --- |
| `clinic` | `false` | Consultório. Ligado, aparecem a opção "No consultório" no agendamento, a linha em Serviços, endereço e mapa em Contato, endereço e horário no rodapé. Desligado, nenhuma menção ao consultório (nem no JavaScript). Antes de ligar, preencha `address`, `mapsUrl` e `clinicHours` em `config/site.ts` e a foto `contato-mapa`. |
| `privacyPolicy` | `true` | Página `/privacidade` (texto em `content/privacy.ts`), com link no rodapé e no consentimento do agendamento. Desligado, o link some e a página sai do sitemap. |

### Rotas e menu — `config/navigation.ts`

Caminhos das páginas, itens do menu e os links que pré-selecionam o tipo no agendamento
(`/agendar?tipo=em-casa` ou `?tipo=video`).

---

## Agendamento

| O quê | Onde |
| --- | --- |
| Dias, horários, duração de cada tipo, folga de deslocamento, antecedência mínima | `config/schedule.ts` |
| CEPs atendidos em casa (prefixo "59090", CEP exato "59080-005" ou faixa "59010-000 a 59025-999"; vale no teste e no Google) | `config/service-area.ts` |
| Valores das consultas (visita em casa por dia útil, noite, fim de semana, feriado ou madrugada) e feriados locais | `config/pricing.ts` |

Dois modos, escolhidos pela variável `BOOKING_PROVIDER`:

- **`mock`** (padrão): nada é enviado. A agenda segue a mesma grade de `config/schedule.ts`, a partir
  de hoje, sem horários ocupados inventados (o que for agendado no teste fica ocupado até reiniciar
  o servidor). CEP atendido: 59090-000 (Ponta Negra), 59078-000 (Capim Macio) ou 59150-000 (Nova Parnamirim);
  fora da área: 01310-100.
- **`google`**: agenda real do Dr. Caio. Os horários livres vêm do Google Agenda dele, a consulta vira
  um evento (vídeo com link do Google Meet; visita em casa como pedido "[A confirmar]"). Configuração
  passo a passo em **[docs/google-agenda.md](docs/google-agenda.md)** (`yarn google:auth` e
  `yarn google:check` ajudam).

## Estrutura

```
app/                 páginas (site em app/(site), agendamento em app/agendar)
components/ui/       componentes básicos (botão, campos, ícones, fotos…)
components/layout/   cabeçalho, rodapé, menu, botão do WhatsApp
components/sections/ blocos das páginas (grade de seção, tabelas, linha do tempo…)
features/booking/    fluxo de agendamento (telas, estado, validação, serviços)
config/              dados do site, flags e rotas
content/             textos de cada página
lib/                 utilitários (máscaras, datas, link do WhatsApp…) e lib/google (Agenda e Meet)
docs/                guias (configuração do Google)
scripts/             google:auth, google:check
public/images/       fotos
```
