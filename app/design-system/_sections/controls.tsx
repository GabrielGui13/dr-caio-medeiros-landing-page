import { Icon } from "@/components/ui/icon";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Radio, RadioGroup } from "@/components/ui/radio-group";
import { RadioCard, RadioCardGroup } from "@/components/ui/radio-card";
import { TextArea, TextField } from "@/components/ui/text-field";
import { features } from "@/config/features";

/*
 * Estados que o navegador só mostra por interação (hover, pressionado, foco) são
 * forçados aqui por classes de demonstração, para a vitrine mostrar todos de uma vez.
 */
const FOCUS_RING = "outline-3 outline-offset-2 outline-focus-ring";
const FOCUS_RING_LIGHT = "outline-3 outline-offset-2 outline-primary-fixed";
const FIELD_FOCUS = `border-primary inset-ring-1 inset-ring-primary ${FOCUS_RING}`;

const WHATSAPP_HOVER =
  "bg-[color-mix(in_srgb,var(--color-secondary),black_14%)]";
const LIGHT_PRESSED =
  "bg-[color-mix(in_srgb,var(--color-primary-fixed),var(--color-primary)_16%)]";

type ButtonVariant = "default" | "secondary" | "whatsapp" | "light";

const variants: {
  variant: ButtonVariant;
  name: string;
  icon: React.ReactNode;
  hover: string;
  pressed: string;
  focus: string;
}[] = [
  {
    variant: "default",
    name: "Primário",
    icon: <Icon name="calendar" />,
    hover: "bg-primary-container",
    pressed: "bg-footer",
    focus: FOCUS_RING,
  },
  {
    variant: "secondary",
    name: "Secundário",
    icon: <Icon name="calendar" />,
    hover: "bg-surface-container-low",
    pressed: "bg-surface-container",
    focus: FOCUS_RING,
  },
  {
    variant: "whatsapp",
    name: "WhatsApp",
    icon: <Icon name="whatsapp" />,
    hover: WHATSAPP_HOVER,
    pressed: "bg-on-secondary-container",
    focus: FOCUS_RING,
  },
  {
    variant: "light",
    name: "Claro (fundo escuro)",
    icon: <Icon name="calendar" />,
    hover: "bg-surface-container-lowest",
    pressed: LIGHT_PRESSED,
    focus: FOCUS_RING_LIGHT,
  },
];

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 text-body-sm text-on-surface-variant">{children}</p>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6">
      <h3 className="text-headline-md text-primary">{title}</h3>
      {children}
    </div>
  );
}

const PHONE_HINT = "Enviaremos a confirmação para este número.";
const PHONE_ERROR = "Confira o número: faltam dígitos.";

/* Vitrine dos controles: cada componente × cada estado do Figma */
export function ControlsSection() {
  return (
    <section className="flex flex-col gap-12" aria-labelledby="controles">
      <h2 id="controles" className="text-headline-lg text-primary">
        Controles
      </h2>

      <Block title="Botão">
        <p className="text-body-md text-on-surface-variant">
          Padrão, hover, pressionado e foco são forçados para a vitrine; na
          página real eles respondem ao mouse, ao clique e ao teclado.
        </p>
        <div className="flex flex-col gap-4">
          {variants.map((v) => {
            const dark = v.variant === "light";
            const states = [
              { name: "Padrão", props: {} },
              { name: "Hover", props: { className: v.hover } },
              { name: "Pressionado", props: { className: v.pressed } },
              { name: "Foco", props: { className: v.focus } },
              { name: "Desativado", props: { disabled: true } },
              { name: "Carregando", props: { loading: true } },
            ];
            return (
              <div
                key={v.variant}
                className={
                  dark
                    ? "rounded bg-footer p-6 text-on-footer-muted [&_p]:text-on-footer-muted"
                    : "p-6"
                }
              >
                <p className="mb-4 text-label-lg">{v.name}</p>
                <div className="flex flex-wrap gap-6">
                  {states.map((st) => (
                    <div key={st.name} className="flex flex-col items-start">
                      <Caption>{st.name}</Caption>
                      <Button variant={v.variant} icon={v.icon} {...st.props}>
                        Agendar consulta
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <div>
          <Caption>Somente ícone (56 × 56) e como link (asChild)</Caption>
          <div className="flex flex-wrap gap-4">
            <Button size="icon" aria-label="Agendar">
              <Icon name="calendar" />
            </Button>
            <Button asChild variant="secondary">
              <a href="#controles">Ir para o início da seção</a>
            </Button>
          </div>
        </div>
      </Block>

      <Block title="Campo de texto e texto longo">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          <div>
            <Caption>Linha: vazio</Caption>
            <TextField
              label="Celular com WhatsApp"
              hint={PHONE_HINT}
              placeholder="(00) 00000-0000"
              inputMode="tel"
              autoComplete="tel"
            />
          </div>
          <div>
            <Caption>Linha: preenchido</Caption>
            <TextField
              label="Celular com WhatsApp"
              hint={PHONE_HINT}
              defaultValue="(00) 00000-0000"
              inputMode="tel"
              autoComplete="tel"
            />
          </div>
          <div>
            <Caption>Linha: foco</Caption>
            <TextField
              label="Celular com WhatsApp"
              hint={PHONE_HINT}
              defaultValue="(00) 00000-0000"
              className={FIELD_FOCUS}
            />
          </div>
          <div>
            <Caption>Linha: erro</Caption>
            <TextField
              label="Celular com WhatsApp"
              error={PHONE_ERROR}
              defaultValue="(00) 0000"
              inputMode="tel"
            />
          </div>
          <div>
            <Caption>Linha: desativado</Caption>
            <TextField
              label="Celular com WhatsApp"
              hint={PHONE_HINT}
              defaultValue="(00) 00000-0000"
              disabled
            />
          </div>
          <div>
            <Caption>Linha: opcional</Caption>
            <TextField
              label="Convênio"
              optional
              hint="Deixe em branco se for particular."
            />
          </div>
          <div>
            <Caption>Texto longo: vazio</Caption>
            <TextArea
              label="Celular com WhatsApp"
              hint={PHONE_HINT}
              placeholder="(00) 00000-0000"
            />
          </div>
          <div>
            <Caption>Texto longo: preenchido</Caption>
            <TextArea
              label="Celular com WhatsApp"
              hint={PHONE_HINT}
              defaultValue="(00) 00000-0000"
            />
          </div>
          <div>
            <Caption>Texto longo: foco</Caption>
            <TextArea
              label="Celular com WhatsApp"
              hint={PHONE_HINT}
              defaultValue="(00) 00000-0000"
              className={FIELD_FOCUS}
            />
          </div>
          <div>
            <Caption>Texto longo: erro</Caption>
            <TextArea
              label="Celular com WhatsApp"
              error={PHONE_ERROR}
              defaultValue="(00) 0000"
            />
          </div>
          <div>
            <Caption>Texto longo: desativado</Caption>
            <TextArea
              label="Celular com WhatsApp"
              hint={PHONE_HINT}
              defaultValue="(00) 00000-0000"
              disabled
            />
          </div>
        </div>
      </Block>

      <Block title="Caixa de seleção">
        <div className="grid gap-x-8 md:grid-cols-2">
          <div>
            <Caption>Desmarcado</Caption>
            <Checkbox
              label={
                <>
                  Li e concordo com a <a href="#controles">Política de Privacidade</a>
                </>
              }
            />
          </div>
          <div>
            <Caption>Marcado</Caption>
            <Checkbox
              label="Li e concordo com a Política de Privacidade"
              defaultChecked
            />
          </div>
          <div>
            <Caption>Foco</Caption>
            <Checkbox
              label="Li e concordo com a Política de Privacidade"
              className={FOCUS_RING}
            />
          </div>
          <div>
            <Caption>Desativado</Caption>
            <Checkbox
              label="Li e concordo com a Política de Privacidade"
              disabled
            />
          </div>
          <div>
            <Caption>Com ajuda</Caption>
            <Checkbox
              label="Quero receber lembretes por WhatsApp"
              hint="Você pode mudar de ideia quando quiser."
            />
          </div>
          <div>
            <Caption>Erro</Caption>
            <Checkbox
              label="Li e concordo com a Política de Privacidade"
              error="Marque esta opção para continuar."
            />
          </div>
        </div>
      </Block>

      <Block title="Rádio">
        <div className="grid gap-x-8 md:grid-cols-2">
          <div>
            <Caption>Desmarcado, marcado, foco e desativado</Caption>
            <RadioGroup legend="Quem vai ser atendido?" id="ds-quem">
              <Radio name="ds-quem" value="a" label="Eu mesmo(a)" />
              <Radio
                name="ds-quem"
                value="b"
                label="Eu mesmo(a)"
                defaultChecked
              />
              <Radio
                name="ds-quem"
                value="c"
                label="Eu mesmo(a)"
                className={FOCUS_RING}
              />
              <Radio name="ds-quem" value="d" label="Eu mesmo(a)" disabled />
            </RadioGroup>
          </div>
          <div>
            <Caption>Grupo com erro e legenda escondida (sr-only)</Caption>
            <RadioGroup
              legend="Escolha o período"
              error="Escolha uma opção para continuar."
              id="ds-periodo"
            >
              <Radio name="ds-periodo" value="m" label="Manhã" />
              <Radio name="ds-periodo" value="t" label="Tarde" />
            </RadioGroup>
          </div>
        </div>
      </Block>

      <Block title="Opção de atendimento (RadioCard)">
        <div className="grid max-w-3xl gap-8">
          <div>
            <Caption>Normal</Caption>
            <RadioCardGroup legend="Normal" legendHidden>
              <RadioCard
                name="ds-opc-1"
                value="casa"
                icon={<Icon name="home" />}
                title="Na sua casa"
                description="O médico vai até o seu endereço."
                price="R$ 000 · consulta"
              />
            </RadioCardGroup>
          </div>
          <div>
            <Caption>Selecionada</Caption>
            <RadioCardGroup legend="Selecionada" legendHidden>
              <RadioCard
                name="ds-opc-2"
                value="casa"
                icon={<Icon name="home" />}
                title="Na sua casa"
                description="O médico vai até o seu endereço."
                price="R$ 000 · consulta"
                defaultChecked
              />
            </RadioCardGroup>
          </div>
          <div>
            <Caption>Foco</Caption>
            <RadioCardGroup legend="Foco" legendHidden>
              <RadioCard
                name="ds-opc-3"
                value="casa"
                icon={<Icon name="home" />}
                title="Na sua casa"
                description="O médico vai até o seu endereço."
                price="R$ 000 · consulta"
                className={FOCUS_RING}
              />
            </RadioCardGroup>
          </div>
        </div>
        <div className="max-w-3xl">
          <Caption>
            Grupo (setas do teclado), com selo opcional e erro do grupo
          </Caption>
          <RadioCardGroup
            legend="Escolha como prefere ser atendido"
            error="Escolha uma opção para continuar."
          >
            <RadioCard
              name="ds-opc-g"
              value="casa"
              icon={<Icon name="home" />}
              title="Na sua casa"
              description="O médico vai até o seu endereço."
              price="R$ 000 · consulta"
            />
            <RadioCard
              name="ds-opc-g"
              value="video"
              icon={<Icon name="video" />}
              title="Por vídeo"
              description="Consulta online, de onde você estiver."
              price="R$ 000 · consulta"
              badge="Mais procurado"
            />
            {features.clinic && (
              <RadioCard
                name="ds-opc-g"
                value="clinica"
                icon={<Icon name="clinic" />}
                title="No consultório"
                description="Atendimento presencial na clínica."
                price="R$ 000 · consulta"
              />
            )}
            <RadioCard
              name="ds-opc-g"
              value="indisponivel"
              icon={<Icon name="video" />}
              title="Indisponível"
              description="Sem vagas no momento."
              disabled
            />
          </RadioCardGroup>
        </div>
      </Block>

      <Block title="Acordeão">
        <div className="grid gap-8 lg:grid-cols-3">
          <div>
            <Caption>Fechado</Caption>
            <Accordion
              items={[
                {
                  id: "a",
                  title: "Preciso saber usar computador para a consulta por vídeo?",
                  content:
                    "Não. Você recebe um link no WhatsApp; é só tocar nele na hora marcada.",
                },
              ]}
            />
          </div>
          <div>
            <Caption>Aberto</Caption>
            <Accordion
              defaultValue="a"
              items={[
                {
                  id: "a",
                  title: "Preciso saber usar computador para a consulta por vídeo?",
                  content:
                    "Não. Você recebe um link no WhatsApp; é só tocar nele na hora marcada.",
                },
              ]}
            />
          </div>
          <div>
            <Caption>Foco</Caption>
            <Accordion>
              <AccordionItem
                value="a"
                className="border-primary inset-ring-1 inset-ring-primary"
              >
                <AccordionTrigger className={FOCUS_RING}>
                  Preciso saber usar computador para a consulta por vídeo?
                </AccordionTrigger>
                <AccordionContent>
                  Não. Você recebe um link no WhatsApp; é só tocar nele na hora
                  marcada.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </Block>
    </section>
  );
}
