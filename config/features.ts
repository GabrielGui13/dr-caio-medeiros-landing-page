/*
 * Chaves de funcionalidades. Mude aqui e o site inteiro acompanha.
 *
 * clinic: atendimento no consultório. Desligado (false), NENHUMA menção ao
 * consultório aparece (opção "No consultório", linha em Serviços, endereço e
 * mapa em Contato, horário e endereço no rodapé, textos com "no consultório").
 * Textos que mudam com a flag usam byClinic() de "@/lib/features".
 */
export const features = {
  clinic: false,
} as const;

export type Features = typeof features;
export type FeatureName = keyof Features;
