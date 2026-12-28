import { site } from "@/config/site";

/* Metadados padrão do site (títulos, descrição e Open Graph) */
export const seoContent = {
  siteName: site.name,
  titleDefault: `${site.name} — Médico`,
  titleTemplate: `%s · ${site.name}`,
  description:
    "Clínica geral com o Dr. Caio Medeiros: consultas por vídeo ou na sua casa, com atendimento humanizado.",
  home: {
    title: "Início",
    description:
      "Dr. Caio Medeiros, clínico geral. Consulta sem pressa na sua casa ou por vídeo, para todas as idades, com formação em urgência e emergência.",
  },
} as const;
