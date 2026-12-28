import { site } from "@/config/site";

/* Metadados padrão do site (títulos, descrição e Open Graph) */
export const seoContent = {
  siteName: site.name,
  titleDefault: `${site.name} | Médico Generalista em Natal`,
  titleTemplate: `%s · ${site.name}`,
  description:
    "Clínica geral com o Dr. Caio Medeiros: consultas por vídeo ou na sua casa, com atendimento humanizado.",
  home: {
    title: "Início",
    description:
      "Dr. Caio Medeiros, médico generalista (CRM/RN 14.643). Consulta sem pressa na sua casa, em toda a Grande Natal, ou por vídeo, para todas as idades.",
  },
} as const;
