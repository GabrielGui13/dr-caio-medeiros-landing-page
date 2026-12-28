# Fotos do site

Cada vaga de foto está registrada em `content/images.ts` e é exibida por `<ImageSlot id="..." />`.
Enquanto a vaga não tem `src`, o site mostra o placeholder cinza com a descrição.

## Vagas

| Vaga (id) | Página | Arquivo esperado | Proporção (desktop / celular, medida no Figma) | Tamanho mínimo recomendado (2× o desktop) | Descrição no Figma |
| --- | --- | --- | --- | --- | --- |
| `inicio-retrato` | inicio | `public/images/inicio/inicio-retrato.jpg` | 512:600 (512×600) / celular 342×260 | 1024 × 1200 px | Foto: retrato profissional do Dr. Caio (jaleco, fundo neutro) |
| `inicio-em-casa` | inicio | `public/images/inicio/inicio-em-casa.jpg` | 420:260 (420×260) / celular 342×200 | 840 × 520 px | Foto: Dr. Caio chegando para visita domiciliar, com maleta |
| `inicio-video` | inicio | `public/images/inicio/inicio-video.jpg` | 420:260 (420×260) / celular 342×200 | 840 × 520 px | Foto: consulta por vídeo em um tablet |
| `inicio-conheca` | inicio | `public/images/inicio/inicio-conheca.jpg` | 460:520 (460×520) / celular 342×240 | 920 × 1040 px | Foto: Dr. Caio conversando com paciente e familiar |
| `sobre-retrato` | sobre | `public/images/sobre/sobre-retrato.jpg` | 460:560 (460×560) / celular 342×300 | 920 × 1120 px | Foto: Dr. Caio em pé, meio corpo, ambiente hospitalar |
| `sobre-formatura` | sobre | `public/images/sobre/sobre-formatura.jpg` | 4:3 (galeria "Trajetória no Exército") | 800 × 600 px | Formatura em Medicina |
| `sobre-cerimonia` | sobre | `public/images/sobre/sobre-cerimonia.jpg` | 4:3 (galeria "Trajetória no Exército") | 800 × 600 px | Cerimônia militar, de farda |
| `sobre-ambulancia` | sobre | `public/images/sobre/sobre-ambulancia.jpg` | 4:3 (galeria "Trajetória no Exército") | 800 × 600 px | Com a equipe, na ambulância do Exército |
| `sobre-campo` | sobre | `public/images/sobre/sobre-campo.jpg` | 4:3 (galeria "Trajetória no Exército") | 800 × 600 px | Equipe de saúde em atividade de campo |
| `servicos-em-casa` | servicos | `public/images/servicos/servicos-em-casa.jpg` | 480:400 (480×400) / celular 342×220 | 960 × 800 px | Foto: Dr. Caio com maleta, chegando a uma casa |
| `servicos-video` | servicos | `public/images/servicos/servicos-video.jpg` | 480:400 (480×400) / celular 342×220 | 960 × 800 px | Foto: paciente idosa em consulta por vídeo no tablet |
| `servicos-consultorio` | servicos | `public/images/servicos/servicos-consultorio.jpg` | 480:400 (480×400) / celular 342×220 | 960 × 800 px | Foto: recepção do consultório (só com `features.clinic`) |
| `contato-mapa` | contato | `public/images/contato/contato-mapa.jpg` | 792:280 (792×280) / celular 342×180 | 1584 × 560 px | Imagem estática do mapa (sem incorporar o Google Maps) (só com `features.clinic`) |

A pasta `public/images/agendar/` existe, mas o fluxo de agendamento não tem fotos no Figma.

Em tablet (768 a 1023 px) os blocos ocupam a largura toda da tela (cerca de 720 px); para ficarem
nítidos, prefira arquivos com **pelo menos 1440 px de largura**, mesmo que o mínimo acima seja menor.
A foto é cortada (`object-cover`) para caber em cada proporção, então deixe espaço livre em volta do rosto.

## Como preencher

1. Salve a foto em `public/images/<pagina>/<id>.jpg` (JPG ou WebP, até ~500 KB; o Next otimiza o resto).
2. Em `content/images.ts`, na vaga correspondente, acrescente o campo `src`:

```ts
{
  id: "inicio-retrato",
  page: "inicio",
  src: "/images/inicio/inicio-retrato.jpg",
  // ...demais campos
}
```

3. Se o rosto for cortado no celular (lá a proporção muda), ajuste `position` na vaga
   (ex.: `"50% 0%"` mostra o topo da foto; padrão: centro).
4. Revise o `alt` da vaga: descreva o que a foto mostra, em uma frase curta (vira o texto para leitores de tela).

Não é preciso mexer em nenhuma página: a proporção, o `sizes` e o carregamento prioritário
(só o retrato do hero da Início) já vêm do registro.
