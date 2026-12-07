import { Icon, iconNames } from "@/components/ui/icon";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import { CallToAction } from "@/components/sections/call-to-action";
import { ChannelList, ContactChannel } from "@/components/sections/contact-channel";
import { HoursTable } from "@/components/sections/hours-table";
import { NumberedSteps } from "@/components/sections/numbered-steps";
import { PriceTable } from "@/components/sections/price-table";
import { Quote } from "@/components/sections/quote";
import { Rule } from "@/components/sections/rule";
import { SectionGrid } from "@/components/sections/section-grid";
import { ServiceList, ServiceRow } from "@/components/sections/service-row";
import { TermList } from "@/components/sections/term-list";
import { Timeline } from "@/components/sections/timeline";
import { Button } from "@/components/ui/button";
import { ImageSlot } from "@/components/ui/image-slot";
import { features } from "@/config/features";
import { imageSlots } from "@/content/images";
import { cn } from "@/lib/utils";

const H2 = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <h2 id={id} className="text-headline-lg text-primary">
    {children}
  </h2>
);
const H3 = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-headline-md text-primary">{children}</h3>
);

/* ---------------- Cores ---------------- */
// [token, hex, texto sobre ele, hex do texto, contraste]
type Sw = { token: string; hex: string; pair?: { name: string; hex: string; ratio: string } };
const colorGroups: { title: string; items: Sw[] }[] = [
  {
    title: "Primária",
    items: [
      { token: "primary", hex: "#002045", pair: { name: "on-primary", hex: "#FFFFFF", ratio: "16,6:1 AAA" } },
      { token: "primary-container", hex: "#1A365D", pair: { name: "on-primary-container", hex: "#B4C8EC", ratio: "7,6:1 AAA" } },
      { token: "primary-fixed", hex: "#D6E3FF", pair: { name: "primary", hex: "#002045", ratio: "13,6:1 AAA" } },
      { token: "inverse-primary", hex: "#ADC7F7", pair: { name: "primary", hex: "#002045", ratio: "9,8:1 AAA" } },
    ],
  },
  {
    title: "Secundária",
    items: [
      { token: "secondary", hex: "#2C694E", pair: { name: "on-secondary", hex: "#FFFFFF", ratio: "6,5:1 AA" } },
      { token: "secondary-container", hex: "#AEEECB", pair: { name: "on-secondary-container", hex: "#0E5138", ratio: "6,7:1 AA" } },
    ],
  },
  {
    title: "Superfícies",
    items: [
      { token: "surface", hex: "#F9F9FF", pair: { name: "on-surface", hex: "#161C27", ratio: "16,2:1 AAA" } },
      { token: "surface-container-lowest", hex: "#FFFFFF", pair: { name: "on-surface", hex: "#161C27", ratio: "16,8:1 AAA" } },
      { token: "surface-container-low", hex: "#F1F3FF", pair: { name: "on-surface", hex: "#161C27", ratio: "15,3:1 AAA" } },
      { token: "surface-container", hex: "#E8EEFF", pair: { name: "on-surface", hex: "#161C27", ratio: "14,5:1 AAA" } },
      { token: "surface-container-high", hex: "#E3E8F9", pair: { name: "on-surface", hex: "#161C27", ratio: "13,8:1 AAA" } },
    ],
  },
  {
    title: "Texto e bordas",
    items: [
      { token: "on-surface", hex: "#161C27", pair: { name: "surface", hex: "#F9F9FF", ratio: "16,2:1 AAA" } },
      { token: "on-surface-variant", hex: "#43474E", pair: { name: "surface", hex: "#F9F9FF", ratio: "9,0:1 AAA" } },
      { token: "placeholder", hex: "#6B6F77", pair: { name: "branco", hex: "#FFFFFF", ratio: "5,0:1 AA" } },
      { token: "outline", hex: "#74777F", pair: { name: "preto", hex: "#000000", ratio: "4,7:1; como borda sobre branco 4,5:1 (≥ 3:1)" } },
      { token: "border", hex: "#E2E8F0" },
    ],
  },
  {
    title: "Estados",
    items: [
      { token: "focus-ring", hex: "#002045", pair: { name: "surface", hex: "#F9F9FF", ratio: "16,2:1 AAA" } },
      { token: "disabled", hex: "#E3E8F9", pair: { name: "on-disabled", hex: "#43474E", ratio: "7,7:1 AAA" } },
      { token: "error", hex: "#BA1A1A", pair: { name: "branco", hex: "#FFFFFF", ratio: "6,5:1 AA" } },
      { token: "error-container", hex: "#FFDAD6", pair: { name: "error", hex: "#BA1A1A", ratio: "4,9:1 AA" } },
    ],
  },
  {
    title: "Rodapé",
    items: [
      { token: "footer", hex: "#001B3C", pair: { name: "on-footer-muted", hex: "#C9D6EF", ratio: "11,2:1 AAA" } },
    ],
  },
];

export function ColorsSection() {
  return (
    <section aria-labelledby="ds-cores" className="flex flex-col gap-8">
      <H2 id="ds-cores">Cores</H2>
      {colorGroups.map((g) => (
        <div key={g.title} className="flex flex-col gap-4">
          <H3>{g.title}</H3>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {g.items.map((c) => (
              <li
                key={c.token}
                className="overflow-hidden rounded border border-border bg-surface-container-lowest"
              >
                <div
                  className="flex h-24 items-center px-4 text-label-lg"
                  style={{ backgroundColor: c.hex, color: c.pair?.hex ?? "#161C27" }}
                >
                  {c.pair ? "Aa — texto de exemplo" : "Aa"}
                </div>
                <div className="flex flex-col gap-1 p-4 text-body-sm">
                  <span className="text-label-lg text-primary">{c.token}</span>
                  <span className="text-on-surface-variant">{c.hex}</span>
                  {c.pair && (
                    <span className="text-on-surface-variant">
                      Texto: {c.pair.name} {c.pair.hex} · {c.pair.ratio}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

/* ---------------- Tipografia ---------------- */
const type = [
  ["text-display", "60/1.1 bold, -2px (H1 desktop)", "Cuidado com a sua saúde"],
  ["text-display-mobile", "40/1.15 bold, -1,5px (H1 celular)", "Cuidado com a sua saúde"],
  ["text-headline-lg", "32/1.3 bold, -1px", "Como funciona a consulta"],
  ["text-headline-lg-mobile", "28/1.3 bold", "Como funciona a consulta"],
  ["text-headline-md", "24/1.4 semibold", "Atendimento em casa ou por vídeo"],
  ["text-headline-md-mobile", "22/1.4 semibold", "Atendimento em casa ou por vídeo"],
  ["text-body-lg", "20/1.6 regular", "Escolha o melhor dia e horário para a sua consulta, com calma."],
  ["text-body-md", "18/1.6 regular (base)", "Escolha o melhor dia e horário para a sua consulta, com calma."],
  ["text-body-sm", "16/1.5 regular (mínimo)", "Você receberá a confirmação por mensagem."],
  ["text-label-lg", "18/1.2 semibold (botões, menu)", "Agendar consulta"],
  ["text-label-md", "16/1.2 semibold", "Horário disponível"],
] as const;

export function TypographySection() {
  return (
    <section aria-labelledby="ds-tipografia" className="flex flex-col gap-8">
      <H2 id="ds-tipografia">Tipografia</H2>
      <p className="text-body-md text-on-surface-variant">
        Public Sans. Títulos em primary, texto em on-surface, descrições em on-surface-variant.
      </p>
      <ul className="flex flex-col gap-6">
        {type.map(([cls, spec, sample]) => (
          <li key={cls} className="flex flex-col gap-2 border-b border-border pb-6">
            <p className="text-body-sm text-on-surface-variant">
              {cls} · {spec}
            </p>
            <p className={`${cls} text-primary`}>{sample}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- Raio, espaçamento e efeitos ---------------- */
const spaces = [4, 8, 12, 16, 24, 32, 48, 64, 80, 96];

export function EffectsSection() {
  return (
    <section aria-labelledby="ds-efeitos" className="flex flex-col gap-10">
      <H2 id="ds-efeitos">Raio, espaçamento e efeitos</H2>

      <div className="flex flex-col gap-4">
        <H3>Raio</H3>
        <ul className="flex flex-wrap gap-8">
          {[
            ["radius (4px)", "rounded"],
            ["radius-sm (2px)", "rounded-sm"],
            ["radius-full", "rounded-full"],
          ].map(([label, cls]) => (
            <li key={label} className="flex flex-col items-start gap-2">
              <div className={`size-24 border-2 border-primary bg-primary-fixed ${cls}`} />
              <span className="text-body-sm text-on-surface-variant">{label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-4">
        <H3>Espaçamento</H3>
        <ul className="flex flex-col gap-3">
          {spaces.map((s) => (
            <li key={s} className="flex items-center gap-4">
              <span className="w-16 text-body-sm text-on-surface-variant">{s}px</span>
              <div className="h-6 rounded-sm bg-primary" style={{ width: s }} />
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-4">
        <H3>Foco e sombra</H3>
        <div className="flex flex-wrap gap-12">
          <div className="flex flex-col gap-3">
            <div className="flex h-14 w-64 items-center justify-center rounded border border-outline bg-surface-container-lowest text-body-md outline-[3px] outline-offset-2 outline-focus-ring">
              Anel de foco
            </div>
            <span className="text-body-sm text-on-surface-variant">
              3px focus-ring + 2px de offset (em todo elemento interativo)
            </span>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex h-14 w-64 items-center justify-center rounded bg-surface-container-lowest text-body-md shadow-ambient">
              shadow-ambient
            </div>
            <span className="text-body-sm text-on-surface-variant">
              0 4px 20px rgba(0,0,0,.08) — só em elementos flutuantes
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Ícones ---------------- */

export function IconsSection() {
  return (
    <section aria-labelledby="ds-icones" className="flex flex-col gap-8">
      <H2 id="ds-icones">Ícones</H2>
      <p className="text-body-md text-on-surface-variant">
        Traço de 2px, grade de 24px, cor herdada. Ícones decorativos ficam aria-hidden; com a prop label viram role=&quot;img&quot;.
      </p>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {iconNames.map((name) => (
          <li
            key={name}
            className="flex flex-col items-center gap-3 rounded border border-border bg-surface-container-lowest p-4"
          >
            <Icon
              name={name}
              className={cn("size-6", name === "whatsapp" ? "text-secondary" : "text-primary")}
            />
            <span className="text-center text-body-sm break-all text-on-surface-variant">
              {name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- Fotos ---------------- */
export function PhotosSection() {
  const slots = imageSlots.filter((s) => features.clinic || !s.requires);
  return (
    <section aria-labelledby="ds-fotos" className="flex flex-col gap-8">
      <H2 id="ds-fotos">Fotos (ImageSlot)</H2>
      <p className="text-body-md text-on-surface-variant">
        Vagas registradas em content/images.ts. Sem src mostram o placeholder; veja
        public/images/README.md para preencher.
      </p>
      <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {slots.map((s) => (
          <li key={s.id} className="flex flex-col gap-2">
            <ImageSlot id={s.id} />
            <span className="text-body-sm text-on-surface-variant">
              {s.id} · {s.aspectRatio}
              {s.aspectRatioMobile ? ` (celular ${s.aspectRatioMobile})` : ""}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- Layout ---------------- */
export function LayoutSection() {
  return (
    <section aria-labelledby="ds-layout" className="flex flex-col gap-10">
      <H2 id="ds-layout">Layout</H2>

      <div className="flex flex-col gap-4">
        <H3>Header / Desktop</H3>
        {(
          [
            ["Início", "/"],
            ["Sobre", "/sobre"],
            ["Serviços", "/servicos"],
            ["Contato", "/contato"],
            ["Agendamento", "/agendar"],
          ] as const
        ).map(([label, path]) => (
          <div key={label} className="flex flex-col gap-2">
            <p className="text-body-sm text-on-surface-variant">Página = {label}</p>
            <div
              role="region"
              aria-label={`Amostra do cabeçalho, página ${label}`}
              tabIndex={0}
              className="overflow-x-auto rounded border border-border"
            >
              <div className="min-w-[1100px]">
                {/* inert: é só uma amostra; sem isso o leitor de tela veria vários menus repetidos */}
                <div inert>
                  <Header layout="desktop" currentPath={path} variant={path === "/agendar" ? "booking" : "site"} static />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        <H3>Header / Mobile</H3>
        <div className="w-full max-w-[390px] overflow-hidden rounded border border-border">
          <div inert>
            <Header layout="mobile" currentPath="/" static />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <H3>Barra de ações / Mobile</H3>
        <div className="w-full max-w-[390px] overflow-hidden rounded border border-border bg-surface">
          <MobileActionBar static />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <H3>WhatsApp flutuante</H3>
        <div className="w-fit rounded border border-border bg-surface p-8">
          <WhatsAppFab static />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <H3>Footer</H3>
        <Footer className="rounded" withActionBar={false} />
      </div>
    </section>
  );
}

/* ---------------- Blocos compostos ---------------- */
export function SectionBlocksSection() {
  return (
    <section aria-labelledby="ds-blocos" className="flex flex-col gap-10">
      <H2 id="ds-blocos">Blocos compostos (components/sections)</H2>

      <div className="flex flex-col gap-4">
        <H3>SectionGrid + Rule + TermList</H3>
        <div className="overflow-hidden rounded border border-border">
          <SectionGrid
            as="div"
            headingLevel={3}
            title="Como é a consulta"
            intro="O que você pode esperar em qualquer formato de atendimento."
          >
            <TermList
              items={[
                { term: "Tempo para ouvir", description: "Consulta sem pressa, focada na sua história de vida e na sua rotina." },
                { term: "Explicação clara", description: "Sem termos difíceis. Você sai sabendo o que fazer e por quê." },
              ]}
            />
          </SectionGrid>
        </div>
        <p className="text-body-sm text-on-surface-variant">Rule: tone primary / border, weight 1 / 2</p>
        <div className="flex flex-col gap-4">
          <Rule weight={2} />
          <Rule tone="border" />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <H3>Timeline</H3>
        <div className="max-w-[792px]">
          <Timeline
            items={[
              { period: "[ano]", title: "Graduação em Medicina", place: "[Instituição]", text: "Formação médica completa." },
              { period: "[ano]", title: "Medicina militar", place: "[Organização militar]", text: "Atuação em hospitais militares, com rotina de disciplina, protocolo e trabalho em equipe." },
            ]}
          />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <H3>NumberedSteps</H3>
        <NumberedSteps
          items={[
            { title: "Escolha o tipo", text: "Em casa ou por vídeo — com o preço à vista." },
            { title: "Escolha dia e horário", text: "Os horários livres aparecem em botões grandes." },
            { title: "Receba a confirmação", text: "Pelo WhatsApp e por e-mail." },
          ]}
        />
      </div>

      <div className="flex flex-col gap-4">
        <H3>ServiceRow (detail) em ServiceList</H3>
        <ServiceList variant="detail">
          <ServiceRow
            variant="detail"
            image="servicos-em-casa"
            icon="home"
            title="Atendimento em casa"
            headingLevel={3}
            text="O médico vai até você. Ideal para idosos e para quem tem dificuldade de locomoção."
            features={[
              { title: "Comodidade", text: "Sem deslocamento cansativo e sem sala de espera." },
              { title: "Segurança", text: "Menos exposição a ambientes com outras doenças." },
            ]}
            price="R$ 000 por consulta · deslocamento incluso"
            note="Atendemos: [bairros/região]."
            actions={
              <Button asChild>
                <a href="#ds-blocos">Agendar visita em casa</a>
              </Button>
            }
          />
        </ServiceList>
      </div>

      <div className="flex flex-col gap-4">
        <H3>PriceTable</H3>
        <PriceTable
          caption="Valores e formas de pagamento por tipo de atendimento"
          columns={["Em casa", "Por vídeo"]}
          rows={[
            { label: "Valor", cells: ["R$ 000", "R$ 000"] },
            { label: "Duração", cells: ["Cerca de 60 min", "Cerca de 40 min"] },
            { label: "Pagamento", cells: ["Pix, cartão ou dinheiro no dia", "Pix ou cartão antes da consulta"] },
          ]}
        />
      </div>

      <div className="flex flex-col gap-4">
        <H3>ContactChannel e HoursTable</H3>
        <ChannelList>
          <ContactChannel
            icon="whatsapp"
            tone="whatsapp"
            label="WhatsApp"
            value="(00) 00000-0000"
            text="A forma mais rápida. Mande mensagem ou áudio."
            action={<Button asChild variant="whatsapp"><a href="#ds-blocos"><Icon name="whatsapp" />Abrir conversa</a></Button>}
          />
          <ContactChannel
            icon="phone"
            label="Telefone"
            value="(00) 0000-0000"
            text="Ligue em horário de atendimento."
            action={<Button asChild variant="secondary"><a href="#ds-blocos"><Icon name="phone" />Ligar agora</a></Button>}
          />
        </ChannelList>
        <HoursTable
          caption="Horário de atendimento"
          rows={[
            { label: "Atendimento em casa", hours: "Segunda a sexta, [faixa de horário] — combinado no agendamento" },
            { label: "Domingos e feriados", hours: "Fechado" },
          ]}
        />
      </div>

      <div className="flex flex-col gap-4">
        <H3>Quote e CallToAction</H3>
        <Quote cite="— Dr. Caio Medeiros">
          A medicina militar me ensinou a cuidar do corpo; a geriatria me ensinou a cuidar da alma.
        </Quote>
        <CallToAction id="ds-cta" title="Um cuidado sob medida para você e sua família.">
          <Button asChild variant="secondary" className="border-2"><a href="#ds-blocos">Ver serviços</a></Button>
          <Button asChild><a href="#ds-blocos">Agendar consulta</a></Button>
        </CallToAction>
      </div>
    </section>
  );
}
