# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Clientes**: pessoas de Arapiraca e do Agreste com um problema de Direito Civil ou do Consumidor (contrato, cobrança indevida, negativação, família, indenização) que querem saber se ela pode ajudar e como falar com ela.
- **Escritórios de advocacia** que contratam assistente jurídica, paralegal ou bacharel.
- **Empresas** (departamento jurídico, administrativo ou de RH), onde pesa a experiência dela com documentos, admissão/demissão e atendimento.
- **Contatos e indicações** da rede dela, que recebem o link pelo WhatsApp ou Instagram, quase sempre no celular, e querem saber em poucos segundos quem ela é e como falar com ela.

## Product Purpose

Site de advocacia e portfólio de Thalia Mirelly de Oliveira, advogada inscrita na OAB/AL sob o nº 24.257, Bacharel em Direito (Faculdade Cesmac do Agreste, 2018–2023), de Arapiraca (AL). Serve dois públicos com a mesma página: quem precisa de orientação em Direito Civil ou do Consumidor entende como ela trabalha e chama no WhatsApp; quem pode contratá-la (escritório ou empresa) vê formação e experiência e baixa o currículo. Sucesso = uma conversa iniciada (WhatsApp, e-mail ou LinkedIn) ou um currículo baixado.

## Positioning

Advogada recém-inscrita que já chega com anos de rotina administrativa real: conferência e organização de documentos, admissão e demissão, apoio à folha, atendimento ao público. Une a formação jurídica (Direito Civil e do Consumidor) a uma prática de organização e cuidado com cada documento que um recém-formado típico não tem.

## Operating Context

- Ponto de entrada principal: link compartilhado em WhatsApp/Instagram, aberto no celular.
- Recrutadores e escritórios comparam o site com o currículo em PDF; os dois precisam contar a mesma história (o PDF é gerado da mesma fonte de dados).
- Região: Arapiraca e Agreste alagoano.

## Capabilities and Constraints

- Site estático em Astro + Tailwind v4, publicado em https://thalia.devfrs.com pelo Cloudflare Workers Builds (deploy automático a cada push na main). Conteúdo centralizado em `src/data/site.ts`.
- Inscrição: **OAB/AL 24.257** (informada pelo usuário em 26/11/2026; não conferida no CNA).
- Publicidade segue o **Provimento nº 205/2021 do CFOAB**: caráter informativo, discrição e sobriedade; sem promessa de resultado, sem preço ou condição de pagamento, sem comparação com colegas, sem depoimentos de clientes, sem captação de clientela. O aviso legal no rodapé permanece.
- Contatos: WhatsApp (82) 9 9698-4433 (confirmado). E-mail e LinkedIn: em aberto (TODO em `site.ts`; o link só aparece quando preenchido).
- Currículo em PDF gerado a partir do próprio site (página `/curriculo`).
- Domínio: https://thalia.devfrs.com (subdomínio do devfrs.com). Um `.adv.br` próprio continua opcional.

## Brand Commitments

- A foto atual (retrato P&B de estúdio em fundo preto; original em `src/assets/thalia.png`, publicada como `public/images/thalia-768.webp` e `thalia-480.webp`) permanece.
- O nome "Thalia Mirelly" em letra cursiva é o logotipo/assinatura.
- Direito Civil e Direito do Consumidor continuam como as duas áreas de atuação.

## Evidence on Hand

- Formação: Bacharelado em Direito, Faculdade Cesmac do Agreste, 2018–2023.
- Experiência: Assistente Administrativa na Zap Consultoria em RH (set–dez/2025); Auxiliar Administrativa (mar–set/2020) e Jovem Aprendiz (2017–2019) na Comercial Arapiraquense de Produtos Agrícolas.
- Cursos: Word 2016 Avançado e PowerPoint 2016 Avançado (Fundação Bradesco); Gestão Empresarial e Operador de Informática (Click Aki).
- Não existem depoimentos, números de casos, clientes ou prêmios. Não inventar nenhum.

## Product Principles

1. Verdade antes de impressão: nada que prometa resultado, invente experiência ou fuja do Provimento 205/2021.
2. Trinta segundos no celular: quem abre pelo WhatsApp precisa entender quem ela é e achar o contato sem rolar a página inteira.
3. Uma fonte só: site e currículo saem dos mesmos dados.
4. A experiência administrativa é um diferencial, não um rodapé.

## Accessibility & Inclusion

Público amplo, muitos no celular e com conexões irregulares: contraste AA, texto legível sem zoom, página leve, navegação por teclado e respeito a `prefers-reduced-motion`.
