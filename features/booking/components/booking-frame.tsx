import { Icon } from "@/components/ui/icon";
import { bookingContent as c } from "@/content/booking";
import { routes } from "@/config/navigation";
import { cn } from "@/lib/utils";
import type { BookingStep } from "../types";
import { Step, Stepper, type StepStatus } from "./step";
import { WhatsAppHelp } from "./whatsapp-help";

export type ConfirmationKind = "pending" | "confirmed";

type BookingFrameProps = {
  step: BookingStep;
  /** Só na etapa 4 */
  confirmation?: ConfirmationKind;
  children: React.ReactNode;
};

function statusAt(index: number, step: BookingStep, confirmation?: ConfirmationKind): StepStatus {
  const current = index + 1;
  if (step === 4) return confirmation === "confirmed" || current < 4 ? "done" : "current";
  if (current < step) return "done";
  return current === step ? "current" : "upcoming";
}

/* Lateral (só no desktop): resumo, lista de etapas e caixa do WhatsApp (Figma "Lateral") */
function BookingAside({ step, confirmation }: Pick<BookingFrameProps, "step" | "confirmation">) {
  const s = c.steps;
  const pending = step === 4 && confirmation === "pending";
  const items = [
    { title: s.type.title, icon: <Icon name="stethoscope" />, href: routes.booking },
    { title: s.schedule.title, icon: <Icon name="calendar" />, href: routes.bookingSchedule },
    { title: s.details.title, icon: <Icon name="user" />, href: routes.bookingDetails },
    {
      title: pending ? s.confirmation.titlePending : s.confirmation.title,
      icon: <Icon name={pending ? "hourglass" : "check-circle"} />,
    },
  ];
  const labels: Record<StepStatus, string> = {
    done: s.status.done,
    current: pending ? s.status.waiting : s.status.current,
    upcoming: s.status.upcoming,
  };
  const after = step === 4;

  return (
    <aside
      aria-label={c.aside.title}
      className="hidden w-[400px] shrink-0 flex-col gap-6 self-start rounded bg-surface-container-low p-8 xl:flex"
    >
      <p className="text-headline-lg text-primary">{c.aside.title}</p>
      <p className="text-body-md text-on-surface-variant">{c.aside.intro}</p>
      <Stepper aria-label={s.label}>
        {items.map((item, i) => {
          const status = statusAt(i, step, confirmation);
          return (
            <Step
              key={item.title}
              status={status}
              title={item.title}
              icon={item.icon}
              statusLabel={labels[status]}
              href={step < 4 && item.href ? item.href : undefined}
            />
          );
        })}
      </Stepper>
      <WhatsAppHelp
        question={after ? c.aside.help.questionAfter : c.aside.help.question}
        link={c.aside.help.link}
        message={after ? c.aside.help.messageAfter : c.aside.help.message}
      />
    </aside>
  );
}

/* Moldura das telas do fluxo: lateral + cartão da etapa (no celular, só o conteúdo) */
export function BookingFrame({ step, confirmation, children }: BookingFrameProps) {
  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-6 pt-6 pb-12 md:px-8 xl:flex-row xl:items-start xl:pt-16 xl:pb-24 xl:px-24 lg:pt-12 lg:pb-16">
      <BookingAside step={step} confirmation={confirmation} />
      <div className="flex min-w-0 flex-1 flex-col gap-8 md:rounded md:border md:border-border md:bg-surface-container-lowest md:p-8 lg:p-12">
        {children}
      </div>
    </div>
  );
}

/* "Etapa 2 de 3 · Dia e horário" + barra de 3 segmentos */
export function StepProgress({ step, label }: { step: 1 | 2 | 3; label: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-label-lg text-secondary">{label}</p>
      <div aria-hidden className="flex gap-2">
        {[1, 2, 3].map((n) => (
          <span key={n} className={cn("h-2 flex-1", n <= step ? "bg-secondary" : "bg-surface-container-high")} />
        ))}
      </div>
    </div>
  );
}

/* Voltar / Continuar: lado a lado no desktop; no celular, em coluna com Continuar primeiro (Figma) */
export function StepActions({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row md:items-center md:justify-between [&>*]:w-full md:[&>*]:w-auto">
      {children}
    </div>
  );
}
