---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/curriculo.astro"]
---

## Escopo

Página única `src/pages/index.astro` (advocacia + portfólio). Modo do visitante: **Persuade**. Rota irmã `/curriculo` (versão A4 para impressão/PDF) herda o mesmo mundo em registro sóbrio.

## Público, tarefa e ação

- Cliente com problema Civil ou de Consumo, no celular, vindo do WhatsApp/Instagram: entender se ela atende o caso dele e chamar no WhatsApp.
- Escritório ou empresa: ver formação e experiência e baixar o currículo PDF.
- Restrições: Provimento 205/2021 (informativo, sóbrio, sem promessa de resultado nem preço). Nenhum depoimento ou número inventado.

## Direction contract

THESIS: O site é o Vade Mecum anotado da Thalia: atuação e trajetória organizadas como um código (títulos, artigos, incisos, remissões), com as abas adesivas e o marca-texto de quem estudou com ele. Recusa o site de advogada azul-marinho e dourado com balança e colunas, e o currículo-template de foto ao lado de linha do tempo.

OWN-WORLD: Papel bíblia branco-frio (nunca creme) com leve transparência do verso; tinta preta no texto; rubrica vermelha só em títulos e números de artigo; capa vermelho-código profundo emoldurando as páginas e fechando o livro no rodapé; quatro abas fluorescentes (amarelo, rosa, verde, laranja) presas na borda de corte como navegação; marca-texto nas mesmas cores só para ênfase; ações em bloco de tinta preta sólida, a única cor de ação. Source Serif 4 (texto e display), Archivo condensado nas abas e rótulos, Pinyon Script só na assinatura, em tinta azul de caneta.

STORY: Em uma tela o visitante sabe que é Thalia Mirelly, advogada OAB/AL 24.257, Direito Civil e do Consumidor, Arapiraca. Acredita no cuidado dela com documentos porque o próprio site é um código organizado e remissivo (cada competência remete ao artigo que a comprova). Age: o cliente chama no WhatsApp; o escritório ou a empresa baixa o currículo.

FIRST VIEWPORT: Desktop: o livro aberto sobre a capa vermelha ocupa a tela. Página esquerda = frontispício com o retrato P&B em prancha com legenda. Página direita = folha de rosto (sem cabeço corrido, como na folha de rosto de um livro de verdade): nome em corpo de capa (~5.5rem), "Advogada · OAB/AL 24.257" em tinta preta, ementa de lei recuada à direita ("Dispõe sobre a atuação em…", marca-texto rosa em Direito Civil e do Consumidor), assinatura em tinta azul e as duas ações (WhatsApp em bloco preto sólido; Currículo PDF contornado) acima da dobra. Abas fluorescentes saem da borda direita (Atuação, Trajetória, Sobre, Contato). Mobile: uma página só, com prancha do retrato reduzida no topo, nome, linha da OAB e ações visíveis sem rolar; abas fixas na borda direita.

FORM: Vade Mecum anotado, posição 1 da minha lista ordenada (escolha do impeccable, preferida pelo usuário ao sorteio da posição 5); seed:38b8082caf048ce1. Interação assinatura: a aba da seção atual fica puxada para fora (scroll-spy) e o marca-texto é passado uma vez quando o trecho entra na tela. Movimento de papel: curto, decidido, ease-out exponencial, desligado em reduced-motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Adaptações registradas (pós-revisão)

- Folha de rosto sem cabeço corrido; nas demais páginas o cabeço é o intervalo de artigos ("Arts. 1º a 3º"), como num código.
- Colofão "Arapiraca · Alagoas · ano" no pé da folha de rosto só no desktop.
- Contracapa: a assinatura vai gravada chapada na tinta da capa (a caneta azul não lê sobre o vermelho).
- Abas na ordem de leitura do documento (Sobre, Atuação, Trajetória, Contato); no desktop, as abas das duas páginas visíveis saem juntas.

## Momento memorável

As abas fluorescentes na borda do livro: navegação de verdade com a cara do Vade Mecum de quem estudou para a OAB.

## Em aberto

E-mail e LinkedIn (TODO em `site.ts`). Domínio `.adv.br` próprio (opcional; hoje em thalia.devfrs.com).
