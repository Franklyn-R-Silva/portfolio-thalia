#!/usr/bin/env node
/**
 * Gera, com o Chrome/Chromium do sistema em headless (sem dependências novas):
 *   - public/curriculo-thalia-mirelly.pdf  ← /curriculo/ servido pelo `astro preview`
 *   - public/og-image.png (1200×630)       ← scripts/og.html via file://
 *
 * Uso: npm run curriculo
 * Navegador: procura chromium-browser, chromium e google-chrome no PATH;
 * para usar outro, CHROME_BIN=/caminho/do/chrome npm run curriculo
 */
import { spawn, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(fileURLToPath(import.meta.url), '../..');
const astro = join(root, 'node_modules/astro/astro.js');
const pdfOut = join(root, 'public/curriculo-thalia-mirelly.pdf');
const ogOut = join(root, 'public/og-image.png');
const port = 4391;
const cvUrl = `http://127.0.0.1:${port}/curriculo/`;

function findChrome() {
  if (process.env.CHROME_BIN) return process.env.CHROME_BIN;
  for (const name of ['chromium-browser', 'chromium', 'google-chrome']) {
    for (const dir of (process.env.PATH ?? '').split(delimiter)) {
      if (dir && existsSync(join(dir, name))) return join(dir, name);
    }
  }
  throw new Error('Chrome/Chromium não encontrado no PATH; defina CHROME_BIN.');
}

function run(cmd, args, timeout) {
  const r = spawnSync(cmd, args, { cwd: root, stdio: 'inherit', timeout });
  if (r.status !== 0) throw new Error(`${cmd} saiu com ${r.status ?? r.signal}`);
}

/** Roda o navegador com um perfil temporário (não encosta no perfil aberto do usuário). */
function chrome(bin, tmp, args) {
  run(bin, [
    '--headless',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--hide-scrollbars',
    `--user-data-dir=${join(tmp, 'perfil')}`,
    '--run-all-compositor-stages-before-draw',
    '--virtual-time-budget=10000', // dá tempo das fontes carregarem antes de imprimir
    ...args,
  ], 90_000);
}

async function waitForServer(preview, url, ms = 30_000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (preview.exitCode !== null) throw new Error('astro preview encerrou antes de responder');
    try {
      if ((await fetch(url)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`sem resposta de ${url} em ${ms / 1000}s`);
}

const pdfPages = (file) => readFileSync(file, 'latin1').match(/\/Type\s*\/Page\b(?!s)/g)?.length ?? 0;
const pngSize = (file) => {
  const b = readFileSync(file);
  return [b.readUInt32BE(16), b.readUInt32BE(20)]; // IHDR
};

const bin = findChrome();
const tmp = mkdtempSync(join(tmpdir(), 'thalia-curriculo-'));
let preview;
const stopPreview = () => preview?.exitCode === null && preview.kill('SIGTERM');
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => (stopPreview(), process.exit(130)));

try {
  console.log(`› navegador: ${bin}\n› build`);
  run(process.execPath, [astro, 'build']);

  console.log(`› preview em ${cvUrl}`);
  preview = spawn(process.execPath, [astro, 'preview', '--host', '127.0.0.1', '--port', String(port)], {
    cwd: root,
    stdio: ['ignore', 'inherit', 'inherit'],
  });
  await waitForServer(preview, cvUrl);

  // grava no temporário e só copia se deu certo: um erro não apaga o PDF anterior
  const pdfTmp = join(tmp, 'curriculo.pdf');
  chrome(bin, tmp, ['--no-pdf-header-footer', `--print-to-pdf=${pdfTmp}`, cvUrl]);
  stopPreview();
  if (!existsSync(pdfTmp)) throw new Error('o navegador não gerou o PDF');
  copyFileSync(pdfTmp, pdfOut);
  const pages = pdfPages(pdfOut);
  console.log(`✓ ${pdfOut} (${pages} página${pages === 1 ? '' : 's'})`);

  const ogTmp = join(tmp, 'og.png');
  chrome(bin, tmp, [
    '--allow-file-access-from-files', // fontes e retrato vêm de file://
    '--force-device-scale-factor=1',
    '--window-size=1200,630',
    `--screenshot=${ogTmp}`,
    pathToFileURL(join(root, 'scripts/og.html')).href,
  ]);
  if (!existsSync(ogTmp)) throw new Error('o navegador não gerou a og-image');
  const [w, h] = pngSize(ogTmp);
  if (w !== 1200 || h !== 630) throw new Error(`og-image saiu ${w}×${h}, esperado 1200×630`);
  copyFileSync(ogTmp, ogOut);
  console.log(`✓ ${ogOut} (${w}×${h})`);

  if (pages !== 1) throw new Error(`o currículo deve caber em 1 página A4, saiu com ${pages}`);
} catch (err) {
  console.error(`✗ ${err.message}`);
  process.exitCode = 1;
} finally {
  stopPreview();
  rmSync(tmp, { recursive: true, force: true });
}
