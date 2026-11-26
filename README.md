# Thalia Mirelly · Advocacia

Site de advocacia e portfólio de **Thalia Mirelly de Oliveira**, advogada
inscrita na **OAB/AL sob o nº 24.257**, em Arapiraca (AL). Uma página só para
dois públicos:

- quem precisa de orientação em **Direito Civil** ou **Direito do Consumidor**
  entende como ela trabalha e chama no WhatsApp;
- escritórios e empresas veem formação e experiência e baixam o
  **currículo em PDF**, gerado dos mesmos dados do site.

Direção visual: **"Vade Mecum anotado"** — papel bíblia branco-frio, rubrica
vermelha nos títulos, capa vermelho-código e abas fluorescentes como
navegação. Detalhes em `DESIGN.md` e no brief em `.impeccable/surfaces/`.

---

## Stack

- **Astro 5** com saída estática.
- **Tailwind CSS v4** (via `@tailwindcss/vite`); os tokens de cor, tipo e
  medida ficam no bloco `@theme` de `src/styles/global.css`.
- **Fontes auto-hospedadas** em `public/fonts/` (WOFF2): Source Serif 4 (texto
  e títulos), Archivo (abas e rótulos) e Pinyon Script (assinatura). Nada é
  carregado de serviços externos.
- Retrato em **WebP** (`public/images/`), com o original em `src/assets/`.
- Publicado em **https://thalia.devfrs.com** pelo **Cloudflare Workers Builds** (deploy automático a cada push na `main`).

Requer Node 20+ (testado em Node 22).

```bash
npm install      # instalar dependências
npm run dev      # servidor local em http://localhost:4321
npm run build    # gera o site estático em dist/
npm run preview  # pré-visualiza o build
npm run curriculo  # regera o currículo PDF e a og-image (ver abaixo)
```

---

## Estrutura

```
.
├─ PRODUCT.md                  → produto, públicos e restrições (OAB)
├─ DESIGN.md                   → sistema visual do site
├─ .impeccable/surfaces/       → brief da página (e do currículo)
├─ .claude/                    → impeccable: skill, agentes e hooks
├─ scripts/
│  ├─ gerar-curriculo.mjs      → gera o PDF do currículo e a og-image
│  └─ og.html                  → arte da og-image (1200 × 630)
├─ src/
│  ├─ data/site.ts             → todo o conteúdo (fonte única)
│  ├─ styles/global.css        → fontes, tokens e estilos de base
│  ├─ layouts/Base.astro       → <head>, SEO, Open Graph, JSON-LD
│  ├─ components/              → seções da página
│  ├─ pages/index.astro        → a página do site
│  ├─ pages/curriculo.astro    → currículo A4 (/curriculo, noindex)
│  └─ assets/thalia.png        → retrato original
└─ public/
   ├─ fonts/                   → WOFF2 auto-hospedadas
   ├─ images/                  → thalia-768.webp, thalia-480.webp
   ├─ curriculo-thalia-mirelly.pdf  → gerado por `npm run curriculo`
   ├─ og-image.png             → gerado por `npm run curriculo`
   └─ favicon.svg
```

---

## Como editar o conteúdo

Todo o texto do site e do currículo está em **`src/data/site.ts`**: `site`
(título, descrição, domínio), `profile`, `contact`, `about`, `practiceAreas`,
`approach`, `timeline` (formação, cursos, experiência e competências),
`contactSection` e `legalNotice`. Edite ali; os componentes e a página
`/curriculo` se atualizam sozinhos. Siga os comentários do arquivo (por
exemplo, a ordem dos artigos numerados).

O PDF do currículo é um arquivo estático: depois de mudar `profile`,
`contact`, `practiceAreas` ou `timeline`, rode `npm run curriculo` e faça
commit do PDF novo.

### Em aberto

| Campo | Onde | Observação |
|---|---|---|
| `contact.email` | `src/data/site.ts` | Vazio. O e-mail só aparece (site e currículo) quando preenchido. |
| `contact.linkedin` | `src/data/site.ts` | Vazio. Mesmo comportamento do e-mail. |

Depois de preencher, rode `npm run curriculo` para o PDF trazer os contatos novos.

---

## Currículo em PDF e og-image

```bash
npm run curriculo
```

O script `scripts/gerar-curriculo.mjs` (Node puro, sem dependências extras):

1. roda `astro build` e sobe o `astro preview` em `127.0.0.1:4391`;
2. imprime `/curriculo/` com o Chrome/Chromium headless em
   **`public/curriculo-thalia-mirelly.pdf`** (A4, uma página; o script acusa
   erro se passar disso) e derruba o preview, mesmo em caso de erro;
3. tira o print de `scripts/og.html` em **`public/og-image.png`**
   (1200 × 630), a imagem que aparece ao compartilhar o link.

Precisa de um Chrome ou Chromium instalado. O script procura
`chromium-browser`, `chromium` e `google-chrome` no `PATH`; para usar outro:

```bash
CHROME_BIN=/caminho/do/chrome npm run curriculo
```

A página `/curriculo` também funciona no navegador (folha A4 centralizada,
com o link "Baixar PDF") e pode ser impressa direto com Ctrl+P. Ela tem
`noindex`, para não concorrer com a página principal nas buscas.

Os dois arquivos gerados vão para o Git: o build do Cloudflare não tem
navegador e só copia o que está em `public/`.

---

## Deploy (Cloudflare Workers Builds)

O repositório está conectado ao Cloudflare (Worker **`portfolio-thalia`**).
**Cada push na `main` publica sozinho** em https://thalia.devfrs.com: o
Cloudflare roda `npm run build` e depois `npx wrangler deploy`, que lê o
`wrangler.jsonc` e serve a pasta `dist` como arquivos estáticos.

Não apague o `wrangler.jsonc`: sem ele, o `wrangler deploy` tenta se
autoconfigurar (`astro add cloudflare`), troca o site para SSR no meio do
build e o deploy quebra.

Se o conteúdo mudou, rode `npm run curriculo` antes e faça commit do PDF e
da og-image. Para publicar à mão (raro), `npx wrangler login` uma vez e
depois `npm run deploy`.

### Domínio

Hoje: `thalia.devfrs.com` (subdomínio do devfrs.com, no mesmo Cloudflare).
Para trocar por um domínio próprio, adicione-o em **Workers → portfolio-thalia
→ Settings → Domains & Routes** e atualize `site.url` (`src/data/site.ts`) e
`site` (`astro.config.mjs`). Para `.adv.br` o registro.br exige comprovação de
inscrição na OAB.

---

## Conformidade com o Provimento nº 205/2021 (CFOAB)

A publicidade na advocacia tem caráter **informativo**, com discrição e
sobriedade. Ao editar textos, mantenha:

- nenhuma promessa de resultado;
- nenhum preço, honorário ou condição de pagamento;
- nenhuma comparação com colegas;
- nenhum depoimento de cliente, número de casos, cliente ou prêmio
  (não existem; não invente);
- nenhuma forma de captação de clientela;
- o aviso legal do rodapé (`legalNotice` em `site.ts`).

O título "Advogada" só vale com inscrição ativa. O número OAB/AL 24.257 foi
informado pela titular; confira no Cadastro Nacional dos Advogados (CNA)
antes de publicar.

---

## Design com o impeccable

O projeto usa o [impeccable](https://impeccable.style) para direção e revisão
de design no Claude Code:

- **Skill** em `.claude/skills/impeccable/`.
- **Hooks** em `.claude/settings.json`: checagens rápidas depois de cada
  edição em arquivos de interface e uma revisão completa ao fim da sessão.
- **Agentes** em `.claude/agents/` (revisão final, movimento, documentação,
  produção de imagens e aplicação de edições manuais).
- **Contexto**: `PRODUCT.md` (produto, públicos e restrições) e `DESIGN.md`
  (sistema visual) na raiz; `.impeccable/surfaces/src-pages-index-astro.md`
  guarda o brief da página e do currículo. O resto de `.impeccable/` é
  temporário e está no `.gitignore`.

Comandos úteis no Claude Code:

| Comando | Para quê |
|---|---|
| `/impeccable critique src/pages/index.astro` | Revisão de UX com nota por heurística |
| `/impeccable audit` | Acessibilidade, desempenho e responsividade |
| `/impeccable polish` | Última passada antes de publicar |
| `/impeccable typeset`, `layout`, `harden` | Ajustes pontuais de tipografia, layout e casos-limite |
| `/impeccable document` | Regera o `DESIGN.md` a partir do código |
