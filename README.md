# Thalia Mirelly · Advocacia

Site institucional (one-page) de **Thalia Mirelly** —
advocacia em **Direito Civil e do Consumidor**, Arapiraca (AL).

Construído em **Astro** (saída estática), com identidade visual própria
(paleta verde *forest ink* em OKLCH, tipografia Libre Caslon Text + Hanken
Grotesk) e pronto para **Cloudflare Pages**.

---

## ✅ Antes de publicar — preencher placeholders

Abra `src/data/site.ts` e substitua os campos marcados com `TODO`:

| Campo | O quê |
|---|---|
| `profile.oab` | Número real da inscrição (ex.: `OAB/AL 12.345`) |
| `site.domain` / `site.url` | Domínio final registrado |
| `astro.config.mjs` → `site` | Mesmo domínio (canonical / OG) |

E adicione a foto em `public/images/thalia.jpg` (ver
`public/images/README.md`). Sem a foto, um monograma aparece no lugar.

> ⚖️ **Conformidade OAB:** o conteúdo segue o tom informativo exigido pelo
> Provimento nº 205/2021 (sem promessa de resultado ou captação). Só use o
> título "Advogada" com inscrição ativa na OAB.

---

## 🚀 Desenvolvimento

```bash
npm install      # instalar dependências
npm run dev      # servidor local em http://localhost:4321
npm run build    # gera o site estático em dist/
npm run preview  # pré-visualiza o build
```

Requer Node 18+ (testado em Node 22).

---

## ☁️ Deploy no Cloudflare Pages

### Opção A — via linha de comando (Wrangler)

```bash
npm run build
npx wrangler pages deploy dist --project-name=thalia-mirelly
```

(É necessário `npx wrangler login` na primeira vez.)

### Opção B — via Git (deploy contínuo)

No painel do Cloudflare Pages → **Create project** → conectar o
repositório. Configuração de build:

| Campo | Valor |
|---|---|
| Framework preset | **Astro** |
| Build command | `npm run build` |
| Build output directory | `dist` |

### Domínio próprio

Em **Custom domains**, adicione o domínio e siga as instruções de DNS.
Para `.adv.br` é exigida comprovação de inscrição na OAB no registro.br.

---

## 🗂️ Estrutura

```
src/
├─ data/site.ts          → conteúdo e configuração (fonte única)
├─ styles/global.css     → tokens de design (OKLCH) + base
├─ layouts/Base.astro    → <head>, SEO, fontes, JSON-LD, reveal
├─ components/           → Header, Hero, About, PracticeAreas,
│                          Approach, Timeline, Contact, Footer, Monogram
└─ pages/index.astro     → composição da página
public/
├─ favicon.svg
└─ images/               → thalia.jpg, og-image.png
```

## ✏️ Como editar textos

Quase todo o conteúdo (nome, contato, áreas, trajetória, textos) está em
**`src/data/site.ts`**. Edite ali — os componentes se atualizam sozinhos.
