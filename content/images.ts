/*
 * Registro de TODAS as vagas de foto do site (levantadas no Figma, só camadas visíveis).
 * Para colocar uma foto: salve o arquivo em public/images/<pagina>/<id>.jpg e
 * preencha `src` da vaga ("/images/<pagina>/<id>.jpg"). Veja public/images/README.md.
 * <ImageSlot id="..." /> lê daqui: sem `src` mostra o placeholder do Figma.
 */

export type ImagePage = "inicio" | "sobre" | "servicos" | "contato" | "agendar";

export type ImageSlotData = {
  id: string;
  page: ImagePage;
  /** Caminho em /public (ex.: "/images/inicio/inicio-hero.jpg"). Vazio = placeholder */
  src?: string;
  /** Texto alternativo da foto real; também é o aria-label do placeholder */
  alt: string;
  /** Proporção no desktop (lg e acima), medida no Figma: "largura / altura" */
  aspectRatio: string;
  /** Proporção no celular, quando difere do desktop (padrão: a mesma do desktop) */
  aspectRatioMobile?: string;
  /** Atributo `sizes` do next/image, conforme o layout */
  sizes: string;
  /** true só para a imagem acima da dobra (retrato do hero da Início): carrega antes */
  priority: boolean;
  /**
   * Ponto da foto que fica visível quando ela é cortada (CSS object-position).
   * Útil no celular, onde a proporção muda: "50% 20%" mantém o rosto. Padrão: centro.
   */
  position?: string;
  /** Texto exato do placeholder no Figma */
  description: string;
  /** Vaga que só existe quando features.clinic está ligado (quem renderiza decide) */
  requires?: "clinic";
};

/*
 * `sizes` para blocos que ocupam a largura toda no celular/tablet (menos as margens
 * de 24px e 32px) e têm largura fixa no desktop. `desktopPx` vem do Figma.
 */
const sizesFull = (desktopPx: number) =>
  `(min-width: 1024px) ${desktopPx}px, (min-width: 768px) calc(100vw - 64px), calc(100vw - 48px)`;

/* Galeria do Sobre: 2 colunas a partir de sm, metade da coluna de 792px no desktop */
const sizesGallery =
  "(min-width: 1024px) 384px, (min-width: 640px) calc(50vw - 48px), calc(100vw - 48px)";

const slots = [
  {
    id: "inicio-retrato",
    page: "inicio",
    src: "/images/inicio/inicio-hero.jpg",
    position: "50% 15%",
    alt: "Dr. Caio Medeiros de jaleco e braços cruzados, encostado na parede de um corredor de hospital",
    aspectRatio: "680 / 760",
    aspectRatioMobile: "342 / 300",
    sizes: "(min-width: 1024px) 47vw, calc(100vw - 48px)",
    priority: true,
    description: "Foto: Dr. Caio de jaleco no corredor do hospital",
  },
  {
    id: "inicio-exercito",
    page: "inicio",
    src: "/images/inicio/inicio-exercito.jpg",
    position: "35% 20%",
    alt: "Dr. Caio de farda e quepe, em formação numa cerimônia do Exército",
    aspectRatio: "1 / 1",
    aspectRatioMobile: "390 / 300",
    sizes: "(min-width: 1024px) 50vw, 100vw",
    priority: false,
    description: "Foto: cerimônia militar",
  },
  {
    id: "inicio-ambulancia",
    page: "inicio",
    src: "/images/sobre/sobre-ambulancia.jpg",
    alt: "Dr. Caio de farda camuflada, com a equipe, na porta de uma ambulância do Exército",
    aspectRatio: "3 / 2",
    sizes: "(min-width: 1024px) 252px, 50vw",
    priority: false,
    description: "Foto: com a equipe na ambulância",
  },
  {
    id: "inicio-campo",
    page: "inicio",
    src: "/images/sobre/sobre-campo.jpg",
    alt: "Dr. Caio com a equipe de saúde em atividade de campo, à noite",
    aspectRatio: "3 / 2",
    sizes: "(min-width: 1024px) 252px, 50vw",
    priority: false,
    description: "Foto: equipe de saúde em atividade de campo",
  },



  {
    id: "inicio-conheca",
    page: "inicio",
    src: "/images/inicio/inicio-familia.jpg",
    position: "50% 20%",
    alt: "Dr. Caio, de jaleco, lendo um livro de medicina",
    aspectRatio: "560 / 480",
    aspectRatioMobile: "342 / 260",
    sizes: sizesFull(560),
    priority: false,
    description: "Foto: Dr. Caio conversando com paciente e familiar",
  },
  {
    id: "sobre-retrato",
    page: "sobre",
    // Nome novo a cada troca de foto: o cache do Next e do navegador guardam pelo endereço
    src: "/images/sobre/sobre-retrato-jaleco.jpg",
    position: "50% 15%",
    alt: "Dr. Caio de jaleco branco e estetoscópio no pescoço, em fundo claro",
    aspectRatio: "460 / 560",
    aspectRatioMobile: "342 / 300",
    sizes: sizesFull(460),
    priority: false,
    description: "Foto: Dr. Caio de jaleco, meio corpo, fundo branco",
  },
  {
    id: "sobre-formatura",
    page: "sobre",
    src: "/images/sobre/sobre-formatura.jpg",
    alt: "Dr. Caio na formatura em Medicina, de beca, segurando o canudo",
    aspectRatio: "4 / 3",
    sizes: sizesGallery,
    priority: false,
    description: "Dr. Caio na formatura em Medicina, de beca, segurando o canudo",
  },
  {
    id: "sobre-cerimonia",
    page: "sobre",
    src: "/images/sobre/sobre-cerimonia.jpg",
    alt: "Dr. Caio de farda e quepe, em formação numa cerimônia do Exército",
    aspectRatio: "4 / 3",
    sizes: sizesGallery,
    priority: false,
    description: "Dr. Caio de farda e quepe, em formação numa cerimônia do Exército",
  },
  {
    id: "sobre-ambulancia",
    page: "sobre",
    src: "/images/sobre/sobre-ambulancia.jpg",
    alt: "Dr. Caio de farda camuflada e boina, com a equipe, na porta de uma ambulância do Exército",
    aspectRatio: "4 / 3",
    sizes: sizesGallery,
    priority: false,
    description: "Dr. Caio de farda camuflada e boina, com a equipe, na porta de uma ambulância do Exército",
  },
  {
    id: "sobre-campo",
    page: "sobre",
    src: "/images/sobre/sobre-campo.jpg",
    alt: "Dr. Caio com a equipe de saúde em atividade de campo, à noite, com braçadeiras da Cruz Vermelha",
    aspectRatio: "4 / 3",
    sizes: sizesGallery,
    priority: false,
    description: "Dr. Caio com a equipe de saúde em atividade de campo, à noite, com braçadeiras da Cruz Vermelha",
  },
  {
    id: "servicos-em-casa",
    page: "servicos",
    alt: "Dr. Caio com a maleta, chegando a uma casa",
    aspectRatio: "480 / 400",
    aspectRatioMobile: "342 / 220",
    sizes: sizesFull(480),
    priority: false,
    description: "Foto: Dr. Caio com maleta, chegando a uma casa",
  },
  {
    id: "servicos-video",
    page: "servicos",
    alt: "Paciente idosa em consulta por vídeo, em um tablet",
    aspectRatio: "480 / 400",
    aspectRatioMobile: "342 / 220",
    sizes: sizesFull(480),
    priority: false,
    description: "Foto: paciente idosa em consulta por vídeo no tablet",
  },
  {
    id: "servicos-consultorio",
    page: "servicos",
    alt: "Recepção do consultório",
    aspectRatio: "480 / 400",
    aspectRatioMobile: "342 / 220",
    sizes: sizesFull(480),
    priority: false,
    description: "Foto: recepção do consultório",
    requires: "clinic",
  },
  {
    id: "contato-mapa",
    page: "contato",
    alt: "Mapa com a localização do consultório",
    aspectRatio: "792 / 280",
    aspectRatioMobile: "342 / 180",
    sizes: "(min-width: 1024px) 792px, calc(100vw - 48px)",
    priority: false,
    description: "Imagem estática do mapa (sem incorporar o Google Maps)",
    requires: "clinic",
  },
] as const satisfies readonly ImageSlotData[];

export type ImageId = (typeof slots)[number]["id"];

/** Vagas por id. Preencha `src` aqui para trocar o placeholder pela foto real. */
export const images: Record<ImageId, ImageSlotData> = Object.fromEntries(
  slots.map((slot) => [slot.id, slot]),
) as Record<ImageId, ImageSlotData>;

/** Lista de todas as vagas (útil para o showcase e para conferência) */
export const imageSlots: readonly (ImageSlotData & { id: ImageId })[] = slots;
