# Imagens

## Retrato

- `thalia-768.webp` (768 × 1344) e `thalia-480.webp` (480 × 840): o retrato
  P&B de estúdio usado no site, em WebP, nas duas larguras do `srcset`.
- Original: `src/assets/thalia.png` (768 × 1344, PNG). Ele não é publicado
  como está; serve de fonte para os WebP e para a og-image.

Para trocar a foto, substitua o original e gere de novo os dois WebP na
mesma proporção (por exemplo, com `cwebp -q 80 -resize 480 0 …`). Depois
rode `npm run curriculo` para atualizar a og-image.

## Imagem de compartilhamento

A og-image não fica nesta pasta: `public/og-image.png` (1200 × 630) é gerada
por `npm run curriculo` a partir de `scripts/og.html`, que usa o retrato
original. Para mudar a arte, edite `scripts/og.html` e rode o script.
