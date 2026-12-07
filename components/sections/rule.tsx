import { cn } from "@/lib/utils";

type RuleProps = {
  /** "primary": filete azul-marinho (início de listas); "border": divisória leve */
  tone?: "primary" | "border";
  /** Espessura em px (padrão 1) */
  weight?: 1 | 2;
  /** true (padrão): só visual, escondido de leitores de tela; false: <hr> com semântica de separador */
  decorative?: boolean;
  className?: string;
};

/* Filete horizontal da "Régua" do Figma */
export function Rule({
  tone = "primary",
  weight = 1,
  decorative = true,
  className,
}: RuleProps) {
  const cls = cn(
    "w-full",
    tone === "primary" ? "border-primary" : "border-border",
    weight === 2 ? "border-t-2" : "border-t",
    className,
  );
  if (decorative) return <div aria-hidden="true" className={cls} />;
  return <hr className={cn(cls, "m-0 border-x-0 border-b-0")} />;
}
