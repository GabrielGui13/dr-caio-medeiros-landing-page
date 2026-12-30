import { site } from "@/config/site";
import { cn } from "@/lib/utils";

type CrmLinkProps = {
  className?: string;
};

/*
 * O número do CRM como link para a busca pública do CREMERN, em nova aba.
 * A busca não aceita o número pela URL: a pessoa digita 14643 lá.
 * Mantém a cor e o tamanho do texto em volta; só ganha o sublinhado pontilhado.
 */
export function CrmLink({ className }: CrmLinkProps) {
  return (
    <a
      href={site.crmHref}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "rounded underline decoration-dotted decoration-1 underline-offset-4 hover:decoration-solid",
        className,
      )}
    >
      {site.crm}
      <span className="sr-only"> (consultar o registro no site do CREMERN, abre em nova aba)</span>
    </a>
  );
}
