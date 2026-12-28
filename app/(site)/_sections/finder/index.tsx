import { homeContent } from "@/content/home";
import { CoverageCheck } from "./coverage-check";
import { NextSlots } from "./next-slots";

/* Faixa logo abaixo da primeira tela: "Atende no seu bairro?" e "Próximos horários livres" */
export function Finder() {
  return (
    <section aria-label={homeContent.finder.label} className="bg-primary-fixed">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-12 md:px-8 lg:grid-cols-2 lg:gap-16 lg:px-24 lg:py-16">
        <CoverageCheck />
        <NextSlots />
      </div>
    </section>
  );
}
