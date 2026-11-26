---
name: Thalia Mirelly · Advogada
description: O Vade Mecum anotado da Thalia — atuação e trajetória organizadas como um código, com abas adesivas e marca-texto, sobre a capa vermelho-código.
colors:
  cover: "oklch(0.33 0.1 22)"
  cover-deep: "oklch(0.26 0.08 22)"
  cover-ink: "oklch(0.94 0.018 40)"
  cover-muted: "oklch(0.82 0.035 30)"
  cover-rule: "oklch(1 0 0 / 0.08)"
  cover-rule-strong: "oklch(1 0 0 / 0.12)"
  rubric: "oklch(0.47 0.17 25)"
  pen: "oklch(0.42 0.17 262)"
  tab-yellow: "oklch(0.93 0.16 103)"
  tab-pink: "oklch(0.82 0.13 350)"
  tab-green: "oklch(0.87 0.16 148)"
  tab-orange: "oklch(0.83 0.14 62)"
  paper: "oklch(0.972 0.004 250)"
  paper-shade: "oklch(0.93 0.006 250)"
  paper-edge: "oklch(0.86 0.008 250)"
  rule: "oklch(0.84 0.008 250)"
  ink: "oklch(0.2 0.012 260)"
  ink-soft: "oklch(0.34 0.012 260)"
  muted: "oklch(0.46 0.012 260)"
  print-paper: "#fff"
typography:
  display:
    fontFamily: "'Source Serif 4', ui-serif, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(2.9rem, 1.6rem + 5.2vw, 5.6rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.025em"
    fontVariation: "'opsz' 60"
  signature:
    fontFamily: "'Pinyon Script', 'Segoe Script', cursive"
    fontSize: "clamp(2.3rem, 1.8rem + 2vw, 3.4rem)"
    fontWeight: 400
    lineHeight: 1.25
  signature-cover:
    fontFamily: "'Pinyon Script', 'Segoe Script', cursive"
    fontSize: "clamp(2.6rem, 2rem + 2.5vw, 3.8rem)"
    fontWeight: 400
    lineHeight: 1.1
  title:
    fontFamily: "'Source Serif 4', ui-serif, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1.25rem, 1.15rem + 0.5vw, 1.55rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "0.07em"
    fontFeature: "'smcp' 1, 'c2sc' 1"
  section:
    fontFamily: "'Source Serif 4', ui-serif, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "0.08em"
    fontFeature: "'smcp' 1, 'c2sc' 1"
  lead:
    fontFamily: "'Source Serif 4', ui-serif, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1.1rem, 1.04rem + 0.3vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "'Source Serif 4', ui-serif, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)"
    fontWeight: 400
    lineHeight: 1.62
    fontFeature: "'onum' 1, 'pnum' 1"
  note:
    fontFamily: "'Source Serif 4', ui-serif, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(0.84rem, 0.82rem + 0.1vw, 0.9rem)"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "'Archivo', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.14em"
    fontVariation: "'wdth' 75"
  role:
    fontFamily: "'Archivo', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.16em"
    fontVariation: "'wdth' 75"
  tab:
    fontFamily: "'Archivo', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 650
    lineHeight: 1
    letterSpacing: "0.1em"
    fontVariation: "'wdth' 75"
  button:
    fontFamily: "'Archivo', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.98rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "0.01em"
  link:
    fontFamily: "'Archivo', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1.3
rounded:
  none: "0px"
  button: "2px"
  tab: "3px"
spacing:
  cover: "clamp(0.5rem, 0.2rem + 1.6vw, 2rem)"
  page: "clamp(1.5rem, 0.6rem + 3.6vw, 4.5rem)"
  tab: "2.5rem"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0.85rem 1.3rem"
    height: "3rem"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0.85rem 1.3rem"
    height: "3rem"
  button-line-hover:
    backgroundColor: "{colors.paper-shade}"
  link-action:
    textColor: "{colors.ink}"
    typography: "{typography.link}"
  tab:
    backgroundColor: "{colors.tab-yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.tab}"
    rounded: "{rounded.tab}"
    width: "1.95rem"
    height: "clamp(4.5rem, 14vh, 7.25rem)"
  tab-pulled:
    width: "{spacing.tab}"
  page:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "{spacing.page}"
  running-head:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  role-line:
    textColor: "{colors.ink}"
    typography: "{typography.role}"
  law-title:
    textColor: "{colors.rubric}"
    typography: "{typography.title}"
  law-section:
    textColor: "{colors.ink-soft}"
    typography: "{typography.section}"
  article:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    width: "66ch"
  article-number:
    textColor: "{colors.rubric}"
  field:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.55rem 0.15rem"
  back-cover:
    backgroundColor: "{colors.cover-deep}"
    textColor: "{colors.cover-ink}"
    padding: "clamp(2.5rem, 2rem + 3vw, 4.5rem) clamp(1.25rem, 0.5rem + 4vw, 4.5rem) 2rem"
---

# Design System: Thalia Mirelly · Advogada

## Overview

**Creative North Star: "O Vade Mecum anotado"**

O site é o código de bolso de quem estudou para a OAB, aberto sobre a mesa: capa de tecido vermelho-código emoldurando folhas de papel bíblia branco-frio, texto em tinta preta, títulos e números de artigo em rubrica vermelha, abas adesivas fluorescentes presas na borda de corte e trechos passados a marca-texto. Atuação e trajetória não são "seções": são Títulos, Seções, Artigos, incisos e alíneas, com remissões ("v. art. 9º") que levam de uma competência ao artigo que a comprova. O cuidado com documentos que a advogada oferece aparece no próprio objeto, que é organizado, numerado e remissivo.

A densidade é a de um livro de consulta: medida de leitura curta (66ch), entrelinha generosa (1,62), hierarquia feita por versalete, rubrica e numeração, nunca por caixas, cartões ou ícones. O desenho é físico e tem materiais: o tecido da capa tem trama, o bloco de páginas tem espessura na borda, a abertura tem sombra na lombada, a aba tem cola e sombra curta. O movimento é de papel: curto, decidido, desacelerando no fim, e cada gesto acontece uma vez.

Recusa confirmada: o site de advocacia azul-marinho e dourado, com balança, colunas, martelo e fotos de estante; e o currículo-template de foto ao lado de linha do tempo. A rota irmã `/curriculo` é o mesmo mundo em registro sóbrio: mesma tinta, mesma rubrica, mesmas fontes de texto, sem capa, abas, marca-texto nem assinatura.

**Key Characteristics:**
- Livro aberto sobre a capa vermelha: duas páginas por abertura no desktop, páginas empilhadas no celular.
- A gramática do código (Título → Seção → Art. → incisos → alíneas → remissão) é a estrutura de toda a informação.
- Cada cor tem um dono só, e a ação é sempre tinta preta.
- Três vozes tipográficas: serifa para o texto, Archivo estreito (75%) para o aparato do livro, Pinyon Script só para a assinatura.
- Quatro gestos de movimento, cada um uma vez: a assinatura escrita, o marca-texto passado, a aba puxada, a remissão que pinta o número de destino.
- Tudo funciona sem JS e com `prefers-reduced-motion`: o estado final já está no CSS.
- Publicidade conforme o Provimento nº 205/2021 do CFOAB: informativa, discreta e sóbria.

## Colors

Uma capa vermelho-código profunda, papel frio quase branco, tinta preta azulada, uma rubrica vermelha viva e quatro fluorescentes de papelaria, todos em OKLCH (fonte normativa: bloco `@theme static` de `src/styles/global.css`).

### Primary
- **Vermelho-código da capa** (`cover`): o tecido que emoldura o livro. Fundo de `html` e `body`, com a trama autoral de 6px por cima; nunca aparece dentro da página.
- **Vermelho-código fechado** (`cover-deep`): a contracapa no rodapé e o trilho da barra de rolagem. É onde o livro fecha.
- **Gravação clara** (`cover-ink`): texto e assinatura sobre a contracapa, em tinta chapada; contorno de foco dentro dela.
- **Gravação apagada** (`cover-muted`): texto secundário da contracapa (cargo, endereço, aviso legal) e o polegar da barra de rolagem.
- **Filete da capa** (`cover-rule`): o fio de 1px que marca a borda de cima da contracapa. Branco a 8%, para ler como vinco no tecido e não como linha desenhada.
- **Filete do aviso** (`cover-rule-strong`): o fio de 1px que separa o aviso legal e o copyright do resto da contracapa. Branco a 12%, um pouco mais firme porque divide conteúdo. O sublinhado dos links da contracapa usa o mesmo branco a 30% e acende para `cover-ink` no hover.

### Secondary
- **Rubrica** (`rubric`): a voz do código, só em títulos (`Título I — Da advogada`) e números de artigo ("Art. 4º", "Parágrafo único."). Fora disso, só dois sinais de formulário: o cursor de digitação e o filete do campo inválido. No currículo, pinta os rótulos das seções.

### Tertiary
- **Amarelo-aba** (`tab-yellow`): aba e marca-texto da parte "Sobre"; também a seleção de texto do site inteiro.
- **Rosa-aba** (`tab-pink`): aba e marca-texto da parte "Atuação" (os nomes das áreas) e o trecho "Direito Civil e do Consumidor" na ementa da folha de rosto.
- **Verde-aba** (`tab-green`): aba e marca-texto da parte "Trajetória" (formação, cursos e experiência).
- **Laranja-aba** (`tab-orange`): aba e marca-texto da parte "Contato"; a aguada de 22% no campo do formulário em foco.
- **Azul de caneta** (`pen`): só a assinatura manuscrita da folha de rosto. Nenhum link, ícone ou destaque usa essa cor.

### Neutral
- **Papel bíblia** (`paper`): a folha. Fundo de todas as páginas e da folha A4 do currículo; texto do botão sólido.
- **Papel sombreado** (`paper-shade`): a mesa sob a folha do currículo e o fundo do botão contornado no hover.
- **Corte do papel** (`paper-edge`): as linhas alternadas que dão espessura ao bloco de páginas na borda de corte, e o fio contínuo da quebra de página entre páginas empilhadas no celular.
- **Filete** (`rule`): fios sob o cabeço corrido, pauta da área de texto, sublinhado em repouso do link de ação.
- **Tinta** (`ink`): texto corrido, nome, linha de ofício "Advogada · OAB/AL 24.257", todos os botões e links de ação, contorno de foco, rótulos das abas, seta do seletor.
- **Tinta aguada** (`ink-soft`): segunda linha do nome ("de Oliveira"), ementa, títulos de Seção, legenda da prancha, rótulos e linha de base dos campos.
- **Tinta de nota** (`muted`): remissões e notas em itálico miúdo, cabeço corrido, fólio, colofão, placeholder.
- **Papel de impressora** (`print-paper`): só na impressão do `/curriculo`. Na impressão, a folha e a página ficam brancas puras, porque o papel é o da impressora e o branco-frio na tela não deve virar cinza no papel.

### Named Rules
**A Regra do Dono Único.** Cada cor tem um dono só: capa = moldura e contracapa; rubrica = títulos e números de artigo; abas e marca-texto = navegação e ênfase da parte; tinta preta sólida = ação; azul de caneta = assinatura. Uma cor nunca empresta o papel de outra.

**A Regra da Cor da Parte.** Cada parte do livro tem a sua aba — Sobre amarelo, Atuação rosa, Trajetória verde, Contato laranja — e tudo o que destaca dentro dela (marca-texto, foco de campo, traço da remissão no número do artigo) usa a cor dessa aba. Todo artigo declara a aba da sua parte. A seleção de texto é amarela em qualquer parte, como o marca-texto de quem sublinha por conta própria.

**A Regra do Papel Frio.** O papel é branco-frio (matiz 250, croma ≤ 0,008). Creme, marfim, sépia ou "papel envelhecido" são outro livro.

## Typography

**Display Font:** Source Serif 4, variável 200–900, normal e itálico (com ui-serif, Georgia, Times New Roman)
**Body Font:** Source Serif 4 (o mesmo arquivo)
**Label/Mono Font:** Archivo, variável em peso (100–900) e largura (eixo `wdth`, 62–125%, declarado com `font-stretch` no `@font-face`), usada a 75% no aparato (com system-ui); Pinyon Script 400 só na assinatura (com Segoe Script, cursive)

Todas as fontes são auto-hospedadas em `public/fonts/` como WOFF2 com subconjuntos `latin` e `latin-ext` por `unicode-range`, `font-display: swap`, e o `latin` da Source Serif 4 pré-carregado. Nenhuma fonte vem de CDN.

**Character:** Uma serifa editorial de leitura longa faz o papel do texto legal e do nome em corpo de capa; uma grotesca seca faz o aparato do livro (abas, cabeços, fólios, rótulos, botões); uma cursiva de pena aparece só onde há autógrafo.

### Hierarchy
- **Display** (600, `clamp(2.9rem, 1.6rem + 5.2vw, 5.6rem)`, 0,98, −0,025em, `opsz` 60): o nome na folha de rosto, centrado. O sobrenome "de Oliveira" vem logo abaixo a 0,42em, itálico 400, tinta aguada.
- **Assinatura** (Pinyon Script 400, `clamp(2.3rem, 1.8rem + 2vw, 3.4rem)`, 1,25, girada −4°): "Thalia Mirelly" em azul de caneta na folha de rosto.
- **Assinatura da capa** (Pinyon Script 400, `clamp(2.6rem, 2rem + 2.5vw, 3.8rem)`, 1,1, sem rotação): o nome gravado na contracapa em tinta chapada `cover-ink`. É maior que a da folha de rosto porque é a marca na capa, não o autógrafo.
- **Título** (600, `clamp(1.25rem, 1.15rem + 0.5vw, 1.55rem)`, versalete total, 0,07em, centrado, rubrica): "Título I — Da advogada". É o `h2` de cada parte.
- **Seção** (600, corpo do texto, versalete total, 0,08em, centrado, tinta aguada): "Da formação", "Da experiência". É o `h3`.
- **Ementa** (400, `clamp(1.1rem, 1.04rem + 0.3vw, 1.25rem)`, 1,45, máx. `min(27ch, 84%)`): a ementa de lei sob o nome ("Dispõe sobre a atuação em…"), em bloco recuado à direita e alinhado à esquerda, com o trecho das áreas em marca-texto rosa.
- **Body** (400, `clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)`, 1,62, máx. 66ch por artigo): caput, incisos e alíneas; algarismos de texto proporcionais.
- **Nota** (400 itálico, `clamp(0.84rem, 0.82rem + 0.1vw, 0.9rem)`, 1,45, tinta de nota): remissões, legenda da prancha, observações do formulário, aviso legal.
- **Label** (Archivo 500–600, 0,78rem, largura 75%, 0,14–0,16em, caixa alta): cabeço corrido, fólio (0,04em), colofão da folha de rosto, rótulos do formulário, cargo da contracapa.
- **Ofício** (Archivo 600, 0,82rem, 1,2, largura 75%, 0,16em, caixa alta, tinta, algarismos alinhados tabulares): "Advogada · OAB/AL 24.257" sob o nome.
- **Aba** (Archivo 650, 0,78rem, largura 75%, 0,1em, caixa alta, texto vertical): os quatro rótulos de navegação.
- **Ação** (Archivo 600 em largura normal; botão 0,98rem/1,1 com 0,01em; link 0,95rem/1,3): textos de botão e de link de ação.

### Named Rules
**A Regra das Três Vozes.** Serifa é a lei (texto e display); Archivo é o aparato do livro (abas, cabeços, fólios, rótulos, botões); Pinyon Script é só a assinatura, e aparece exatamente duas vezes: folha de rosto e contracapa. Uma voz não invade o lugar da outra.

**A Regra do Aparato Estreito.** Todo aparato em caixa alta (abas, cabeço corrido, fólio, linha de ofício, colofão, rótulos de campo, cargo da contracapa) usa Archivo a 75% de largura (`font-stretch: 75%`, declarado depois do atalho `font`, que zera a largura). Botões e links de ação ficam na largura normal: são para ler e clicar, não para indexar.

**A Regra dos Dois Algarismos.** O texto corrido usa algarismos de texto proporcionais (`oldstyle-nums proportional-nums` no `body`); o que se consulta — número de artigo, período, fólio, número da OAB — usa algarismos alinhados e tabulares.

**A Regra da Numeração de Lei.** Artigo ordinal de 1º a 9º e cardinal a partir de 10, numerado em sequência corrida pela página (`ARTICLES` em `src/data/site.ts`); incisos em romano com travessão ("I –"); alíneas em minúscula com parêntese ("a)"); "Parágrafo único." no lugar do número quando o artigo complementa o anterior. O cabeço corrido de cada página é o intervalo dos artigos que ela contém, gerado por `artSpan()` ("Art. 13", "Arts. 4º e 5º", "Arts. 1º a 3º"), e cada remissão liga ao seu artigo pelo número. A numeração é gerada, nunca digitada à mão.

## Layout

**O livro.** O conteúdo é um livro de largura `min(100% − 2 × cover, 76rem)`, centrado sobre a capa, com a margem de capa (`spacing.cover`, de 0,5rem a 2rem) em volta e entre as aberturas (2,5 × cover). Cada abertura (`Spread`) tem duas páginas com respiro de página (`spacing.page`, de 1,5rem a 4,5rem).

**Responsivo.** Abaixo de 64rem as páginas empilham numa coluna só: a dobra vira uma quebra de página, um fio contínuo de 1px no corte do papel (`paper-edge`), e cada página reserva à direita a largura da aba + 0,75rem para as abas fixas. A abertura (frontispício + folha de rosto) vira uma página só, com a prancha reduzida no topo (`min(9.5rem, 44vw)` abaixo de 30rem; `min(13rem, 56vw)` de 30 a 64rem), seguida de nome, linha da OAB e ações, para que quem chega pelo WhatsApp ache o contato logo na primeira tela. A partir de 64rem, duas colunas iguais com sombra de lombada no meio; a abertura ocupa `min(100svh − 2 × cover, 60rem)` e a prancha `min(24rem, 78%)`. A partir de 81rem há tecido ao lado do livro e as abas crescem para fora, sobre a capa. Outros cortes: 30rem (prancha maior e ações da folha de rosto lado a lado) e 48rem (contracapa em três colunas, 1,5fr 1fr 1fr).

**Aparato de página.** Cada página interna tem cabeço corrido no topo (o intervalo de artigos daquela página, com filete abaixo) e fólio no pé (centrado no celular; nos cantos externos no desktop). Cabeço e fólio são decorativos (`aria-hidden`). Como num livro, frontispício e folha de rosto não têm cabeço nem fólio.

**Medidas.** Artigo máx. 66ch; ementa `min(27ch, 84%)`; formulário 34rem; aviso legal 80ch. Incisos e alíneas recuam 1,4em e respiram 0,3em entre si; artigos 1,1em entre si (2em em Atuação); Seção 2,4em acima e 1,2em abaixo. `scroll-padding-top` de 1,5rem para que a remissão não esconda o número de destino.

**Currículo (`/curriculo`).** Folha A4 (210 × 297mm, margem de 14mm) sobre a mesa de papel sombreado, em pontos tipográficos (corpo de 10pt, nome de 25pt). Seções em grade de duas colunas: rótulo de 38mm em versalete rubrica e conteúdo. Até 800px vira folha corrida de coluna única com gutter de 16px. Na impressão, página e folha ficam em papel de impressora (`print-paper`), sem sombra e sem o botão de download.

## Elevation & Depth

A profundidade é a de objetos físicos sobre uma mesa, não a de interface: há sombra só onde há um objeto real (o bloco de páginas sobre o tecido, a aba colada na borda, a tinta do botão erguida sob o ponteiro). Dentro da página tudo é chapado; hierarquia vem de tipo, cor e filete.

### Shadow Vocabulary
- **Bloco de páginas** (`box-shadow: 1px 0 0 paper-edge, 2px 0 0 paper, 3px 0 0 paper-edge, 4px 0 0 paper, 5px 0 0 paper-edge, -1px 0 0 paper-edge, -2px 0 0 paper, -3px 0 0 paper-edge, 0 22px 44px -18px oklch(0.12 0.06 22 / 0.7)`): espessura das folhas na borda de corte e sombra do livro no tecido. Só na abertura.
- **Lombada** (gradiente de 5rem no meio da abertura, `oklch(0.3 0.02 250)` de 0 a 0,16 de opacidade): a dobra entre as duas páginas, só a partir de 64rem.
- **Aba em repouso** (`0 2px 5px -2px oklch(0.15 0.05 22 / 0.5)`) e **aba puxada** (`0 4px 10px -3px oklch(0.15 0.05 22 / 0.6)`).
- **Botão sob o ponteiro** (`0 6px 14px -6px oklch(0.2 0.02 260 / 0.45)`): só com `(hover: hover)`; some no clique.
- **Folha do currículo** (`0 1px 2px oklch(0.2 0.012 260 / 0.08), 0 8px 28px oklch(0.2 0.012 260 / 0.1)`): a folha A4 sobre a mesa, só na tela.

### Named Rules
**A Regra do Objeto Físico.** Sombra existe só para um objeto que existe no mundo do livro. Cartões flutuantes, painéis com sombra e blocos "elevados" dentro da página não existem, e a capa não imita relevo: o que está gravado nela é tinta chapada.

## Shapes

Cantos quase retos, como papel cortado e etiqueta adesiva. O botão tem 2px; a aba tem 3px só nos dois cantos livres (o lado colado na página é reto); campos de formulário, páginas, prancha e contracapa têm canto vivo. Fios são finos e honestos: 1px no cabeço, na prancha e nos divisores; 1,5px na borda do botão e na linha de base do campo; fio contínuo de 1px no corte do papel na quebra de página; sobre a capa, fios brancos translúcidos de 1px (8% e 12%). A seta do seletor é a mesma divisa de traço 1,75 dos ícones da casa. A prancha do retrato tem filete duplo (borda de 1px + contorno de 1px afastado 3–4px). O retrato é recortado em retângulo (4:5 no celular, 3:4 no desktop), nunca em círculo.

## Components

### Buttons
Bloco de tinta preta, firme e sem enfeite.
- **Shape:** quase reto (2px), altura mínima de 3rem, borda de 1,5px em tinta.
- **Primary (sólido):** fundo tinta, texto papel, Archivo 600 0,98rem, padding 0,85rem × 1,3rem, ícone SVG de 1,15em à esquerda. É a ação principal: "Conversar no WhatsApp", "Enviar pelo WhatsApp".
- **Secondary (contornado):** fundo transparente, texto e borda em tinta. "Baixar currículo (PDF)".
- **Hover / Focus:** com ponteiro, só ganha sombra (0,18s, ease-out-quint) e o contornado pega o papel sombreado; o bloco não sai do lugar. No clique a tinta afunda 1px e a sombra some (0,06s). Foco: contorno de 2px em tinta com 3px de afastamento.

### Link de ação
Archivo 600 0,95rem em tinta, com ícone SVG de 1,05em e sublinhado em filete que escurece para tinta no hover (0,18s). Usado dentro do texto para a ação secundária: "Conversar sobre Direito Civil" sob cada área, e os canais da parte Contato.

### Inputs / Fields
**Formulário impresso:** rótulo em Archivo 600 0,78rem caixa alta 0,14em em tinta aguada, e uma linha para preencher.
- **Style:** fundo transparente, sem caixa, canto vivo; só a linha de base de 1,5px em tinta aguada. A área de texto tem pauta de caderno em filete a cada 1,62em. O seletor de assunto perde a aparência nativa (`appearance: none`) e ganha a divisa da casa (SVG de traço 1,75 em tinta, 1,1rem, à direita, com 1,75rem de respiro). Placeholder em itálico, tinta de nota. Cursor em rubrica.
- **Focus:** a linha de base escurece para tinta e o campo recebe uma aguada de 22% do laranja-aba (a cor da parte Contato), em 0,18s.
- **Error:** com `:user-invalid`, a linha de base vira rubrica.
- **Envio:** o botão é o sólido de tinta. Com JS, o envio monta nome, assunto e mensagem e abre o WhatsApp. Sem JS, o formulário envia por GET para `wa.me/<número>` numa aba nova, e o campo de mensagem (`name="text"`) chega preenchido no WhatsApp.

### Navigation
**Abas adesivas.** Quatro abas fluorescentes fixas, centradas na vertical, presas na borda de corte direita do livro, na ordem da página: Sobre (amarelo), Atuação (rosa), Trajetória (verde), Contato (laranja). Rótulo vertical em Archivo 650 a 75% de largura, caixa alta, texto em tinta, cantos livres de 3px, sombra curta. Em repouso a aba fica meio escondida (largura da aba − 0,55rem). O scroll-spy observa a faixa do meio da tela (margem `-45% 0px -50% 0px`) e puxa inteiras (`data-open`) as abas de todas as partes que cruzam essa faixa. No desktop, as duas páginas de uma abertura podem cruzá-la juntas, e então saem duas abas. `aria-current="location"` fica só na primeira delas, em ordem de leitura. Entre aberturas, as abas ficam como estavam. A aba em foco e, só onde há ponteiro, a aba sob o mouse também saem. Puxar leva 0,32s, recolher 0,2s, ambos em ease-out-expo; o trilho tem largura fixa, então a aba puxada não arrasta as vizinhas. No celular a aba cresce sobre a margem reservada da página; a partir de 81rem, para fora, sobre o tecido.

A contracapa repete a navegação como lista de links em Archivo 600 0,92rem, sublinhado translúcido que acende no hover.

### Gramática do código (Article)
O componente de conteúdo do site. Um artigo é: número em rubrica 700 com algarismos alinhados ("Art. 4º"), caput (com trecho opcional em marca-texto), incisos e alíneas numerados por contador CSS, e remissão opcional em itálico miúdo, recuada 1,4em. Cada artigo declara a aba da sua parte (`tab`), que define a cor do marca-texto e do traço da remissão no número. Cada artigo tem âncora `#art-<id>` e é o destino das remissões ("v. art. 10", "v. arts. 10 e 12"), em que cada número é um link próprio. Os cursos complementares são um artigo próprio, com alíneas. Os Títulos (`h2`, rubrica, versalete, centrado) abrem cada parte; as Seções (`h3`, tinta aguada, versalete, centrado) dividem o Título. Um "Parágrafo único." usa a mesma marcação do número de artigo.

### Marca-texto
Traço inclinado de caneta fluorescente atrás do texto: gradiente a 100° com pontas soltas, 0,95em de altura a 62% da linha, 65–75% da cor da aba, passando 0,12em da letra sem empurrar a pontuação e quebrando junto com a linha (`box-decoration-break: clone`). O trecho é sempre legível: o traço é fundo, a letra continua em tinta. Marca só ênfase de conteúdo, um trecho curto por artigo, na cor da parte.

### Folha de rosto (TitlePage)
A página direita da abertura, sem cabeço nem fólio: nome em corpo de capa (Display), centrado, com "de Oliveira" em itálico menor; linha de ofício "Advogada · OAB/AL 24.257" em tinta (Ofício); ementa de lei recuada à direita e alinhada à esquerda, com "Direito Civil e do Consumidor" em marca-texto rosa; assinatura em azul de caneta; as duas ações (sólida e contornada; empilhadas até 30rem); e, no pé, só a partir de 64rem, o colofão em Label: "Arapiraca · Alagoas · <ano>". No celular o colofão some, porque repetiria a ementa.

### Frontispício (Frontispiece)
A página esquerda da abertura: o retrato P&B de estúdio em prancha impressa, com filete duplo em tinta e o nome como legenda, em itálico. No celular a prancha encolhe (9,5rem abaixo de 30rem, 13rem até 64rem) e sobe para o topo da página única.

### Contracapa (Footer)
O livro fecha no vermelho-código fechado (`cover-deep`), com o filete da capa (`cover-rule`) na borda de cima. Nela vêm: a assinatura da capa em tinta chapada `cover-ink`, sem sombra de relevo; o cargo em Label estreito `cover-muted`; a navegação; o contato; e, depois do filete do aviso (`cover-rule-strong`), o aviso legal do Provimento nº 205/2021 e o copyright, em nota. Mesma largura do livro; a margem direita reserva a aba no celular.

### Movimento do papel
Curto, decidido, com desaceleração exponencial (`ease-out-expo`: `cubic-bezier(0.16, 1, 0.3, 1)`; estados de controle em `ease-out-quint`: `cubic-bezier(0.22, 1, 0.36, 1)`). Quatro gestos, cada um acontece uma vez:
- **Assinatura escrita:** recorte que abre da esquerda para a direita no ângulo da caneta, 0,9s com 0,35s de espera, `cubic-bezier(0.4, 0.1, 0.3, 1)`. Espera a Pinyon carregar (no máximo 1,2s) para a caneta não escrever na fonte reserva. O estado final não tem recorte.
- **Marca-texto passado:** ao entrar na tela (margem inferior de −12%), o traço cresce de 0 a 100% em 0,9s com 0,15s de espera; trechos que entram juntos passam em sequência, 0,2s um após o outro (no máximo quatro passos). Depois não volta.
- **Aba puxada:** a aba da parte atual sai em 0,32s e recolhe em 0,2s.
- **Remissão `:target`:** quem segue "v. art. 9º" chega ao artigo e o número dele recebe o traço da cor da parte em 0,6s, depois de 0,35s para a rolagem suave chegar; sair é instantâneo. Funciona sem JS.

**Sem JS** (a classe `.js` é posta no `<html>` por um script inline): marca-texto já vem passado, assinatura já vem escrita, remissão funciona, abas ficam em repouso. **Com `prefers-reduced-motion: reduce`:** rolagem instantânea e toda transição ou animação reduzida a 0,01ms; o marca-texto aparece pronto e a assinatura não anima.

## Do's and Don'ts

A publicidade segue o Provimento nº 205/2021 do CFOAB (caráter informativo, discrição e sobriedade) e isso tem consequência visual: nada no desenho pode funcionar como captação, promessa ou prova social.

### Do:
- **Do** usar a gramática do código para toda informação nova: Título (rubrica, versalete) → Seção → Art. numerado pela lista `ARTICLES` → incisos → alíneas, com remissão em itálico miúdo apontando para o artigo que comprova.
- **Do** dar a cada cor um dono só: rubrica só para títulos e números de artigo; aba e marca-texto na cor da parte; tinta preta sólida para toda ação; azul de caneta só na assinatura.
- **Do** manter o nome e o número de inscrição juntos (Advogada · OAB/AL 24.257) na folha de rosto, na parte Contato, na contracapa e no currículo.
- **Do** manter o aviso legal do Provimento nº 205/2021 na contracapa, em nota legível (contraste AA sobre o vermelho fechado).
- **Do** escrever o estado final no CSS e animar só a partir dele: todo gesto precisa funcionar sem JS e desligar com `prefers-reduced-motion`.
- **Do** restringir hover a `(hover: hover)`; no toque, o hover preso deixaria duas abas puxadas.
- **Do** usar os ícones SVG do `Icon.astro` (traço único de 1,75; o do WhatsApp é a marca preenchida), sempre ao lado de texto e na cor do texto.

### Don't:
- **Don't** usar azul-marinho e dourado como paleta, balança, colunas, martelo, estante de livros ou qualquer símbolo de clichê jurídico (o azul de caneta da assinatura é tinta de autógrafo, não marinho de marca).
- **Don't** criar números de desempenho, contadores, selos, estrelas, depoimentos, logos de clientes ou "casos ganhos": o Provimento nº 205/2021 proíbe, e não existem. Os números do livro (artigo, fólio, período, OAB) são numeração, não prova.
- **Don't** mostrar preço, condição de pagamento, comparação com colegas ou promessa de resultado, nem desenhar urgência (contagem regressiva, faixa piscando, pop-up de captação).
- **Don't** pintar ação de rubrica ou de fluorescente: botão e link de ação são tinta.
- **Don't** usar marca-texto como enfeite ou em título; é ênfase de um trecho curto do texto, na cor da parte.
- **Don't** pôr sobretítulo em caixa alta acima de título; o cabeço corrido é aparato da página, separado por filete, e não rotula o Título abaixo dele.
- **Don't** usar creme, marfim ou textura de papel envelhecido; o papel é branco-frio.
- **Don't** usar Pinyon Script fora da assinatura, nem azul de caneta fora dela.
- **Don't** criar cartões com sombra dentro da página; a única sombra é de objeto (livro, aba, tinta do botão).
- **Don't** imitar relevo na capa (sombra de texto de gravação, bisel, brilho); o que está gravado nela é tinta chapada.
- **Don't** levar capa, abas, marca-texto, assinatura ou animação para o currículo; ele é o registro sóbrio do mesmo mundo.
