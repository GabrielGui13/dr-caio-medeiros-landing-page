"use client"

import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { Icon } from "@/components/ui/icon"

type AccordionEntry = {
  id: string
  title: React.ReactNode
  content: React.ReactNode
}

type SingleProps = Omit<
  React.ComponentProps<typeof AccordionPrimitive.Root>,
  "type" | "collapsible" | "value" | "defaultValue" | "onValueChange" | "children"
> & {
  type?: "single"
  collapsible?: boolean
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}

type MultipleProps = Omit<
  React.ComponentProps<typeof AccordionPrimitive.Root>,
  "type" | "collapsible" | "value" | "defaultValue" | "onValueChange" | "children"
> & {
  type: "multiple"
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
}

type AccordionProps = (SingleProps | MultipleProps) & {
  /** Atalho: lista de perguntas. Sem `items`, use AccordionItem/Trigger/Content como filhos. */
  items?: AccordionEntry[]
  children?: React.ReactNode
}

/*
 * Acordeão (Figma "Acordeão"). Radix cuida de aria-expanded, aria-controls,
 * role="region" + aria-labelledby e das setas/Home/End do teclado.
 *
 * <Accordion items={[{ id: "a", title: "Pergunta?", content: <p>Resposta.</p> }]} />
 */
function Accordion({ items, children, className, ...props }: AccordionProps) {
  const body = items
    ? items.map((item) => (
        <AccordionItem key={item.id} value={item.id}>
          <AccordionTrigger>{item.title}</AccordionTrigger>
          <AccordionContent>{item.content}</AccordionContent>
        </AccordionItem>
      ))
    : children
  const cls = cn("flex w-full flex-col gap-3", className)

  if (props.type === "multiple") {
    return (
      <AccordionPrimitive.Root data-slot="accordion" className={cls} {...props}>
        {body}
      </AccordionPrimitive.Root>
    )
  }
  const { collapsible = true, ...rest } = props as SingleProps
  delete rest.type
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      type="single"
      collapsible={collapsible}
      className={cls}
      {...rest}
    >
      {body}
    </AccordionPrimitive.Root>
  )
}

/* Painel branco com borda de 1px; com foco, borda de 2px (via anel interno) */
function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "rounded border border-border bg-surface-container-lowest has-focus-visible:border-primary has-focus-visible:inset-ring-1 has-focus-visible:inset-ring-primary",
        className
      )}
      {...props}
    />
  )
}

/* A linha inteira é o botão; indicador + (fechado) / − (aberto) de 28px */
function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger flex min-h-14 flex-1 cursor-pointer items-center justify-between gap-4 rounded p-6 text-left text-label-lg text-on-surface focus-visible:outline-offset-4 disabled:pointer-events-none disabled:text-on-disabled",
          className
        )}
        {...props}
      >
        <span>{children}</span>
        <Icon
          name="plus"
          className="size-7 shrink-0 group-data-[state=open]/accordion-trigger:hidden"
        />
        <Icon
          name="minus"
          className="hidden size-7 shrink-0 group-data-[state=open]/accordion-trigger:block"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden motion-safe:data-[state=closed]:animate-accordion-up motion-safe:data-[state=open]:animate-accordion-down"
      {...props}
    >
      <div
        className={cn(
          "px-6 pb-6 text-body-md text-on-surface-variant [&_a]:underline [&_a]:underline-offset-4 [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
export type { AccordionEntry, AccordionProps }
