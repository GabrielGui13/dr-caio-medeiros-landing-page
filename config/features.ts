/*
 * Chaves de funcionalidades. Mude aqui e o site inteiro acompanha.
 *
 * clinic: atendimento no consultório. Desligado (false), NENHUMA menção ao
 * consultório aparece (opção "No consultório", linha em Serviços, endereço e
 * mapa em Contato, horário e endereço no rodapé, textos com "no consultório").
 * Textos que mudam com a flag usam byClinic() de "@/lib/features" (ou, nos arquivos
 * que vão para o navegador, a constante local descrita lá). Basta mudar aqui:
 * next.config.ts repassa o valor para o build.
 *
 * privacyPolicy: página /privacidade. Desligado (false) enquanto o texto da política
 * não existe: some o link do rodapé e o consentimento do agendamento fica sem link.
 * Ao criar app/(site)/privacidade/page.tsx, ligue aqui (e inclua a rota no sitemap).
 */
export const features = {
  clinic: false,
  privacyPolicy: false,
} as const;

export type Features = typeof features;
export type FeatureName = keyof Features;
