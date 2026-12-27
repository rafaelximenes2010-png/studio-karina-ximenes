// Auditor da barra de navegação (parte 3 de 3): abre o app como um iPhone 13 (390 px de largura), em Chromium e WebKit
// (o motor do Safari), entra em cada tela, rola até o fim e confere a cada passo que a barra de baixo continua
// encostada no rodapé, por cima de tudo e filha direta do <body>. Depois simula o defeito do iPhone
// (tela deslocada depois que o teclado fecha) e confere que o guardião devolve a barra ao rodapé.
// Uso: servir o app em BASE_URL e rodar `node tests/e2e/nav-audit.mjs`. Falha (código 1) se a barra sair do lugar.
import * as pw from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.BASE_URL || 'http://127.0.0.1:8080/';
const OUT = process.env.EVIDENCE_DIR || 'evidence';
const BROWSERS = (process.env.NAV_BROWSERS || 'chromium,webkit').split(',').map((s) => s.trim()).filter(Boolean);
const SCREENS = ['#/', '#/rapido', '#/criar', '#/biblioteca', '#/agenda', '#/agenda?v=lista', '#/perfil', '#/textos', '#/documentos', '#/ciencia', '#/perfil/ajustes'];
fs.mkdirSync(OUT, { recursive: true });
let failed = 0; const log = [];
const fail = (m) => { failed++; log.push('✘ ' + m); console.log('✘', m); };
const pass = (m) => { log.push('✔ ' + m); console.log('✔', m); };

// Mede a barra dentro da página: onde termina, onde deveria terminar e se algo a cobre
const MEASURE = () => {
  const n = document.querySelector('.bottomnav');
  if (!n) return { missing: true };
  const cs = getComputedStyle(n);
  if (cs.display === 'none' || cs.visibility === 'hidden') return { hidden: true };
  const r = n.getBoundingClientRect();
  const vv = window.visualViewport || { offsetTop: 0, height: innerHeight };
  const expect = vv.offsetTop + vv.height - (parseFloat(cs.bottom) || 0);
  const pts = [[r.left + 12, r.top + 8], [r.left + r.width / 2, r.top + r.height / 2], [r.right - 12, r.bottom - 4]];
  const cover = pts.map(([x, y]) => document.elementFromPoint(x, y)).find((e) => e && !n.contains(e));
  return { bottom: Math.round(r.bottom * 10) / 10, top: Math.round(r.top), expect: Math.round(expect * 10) / 10, height: Math.round(r.height), position: cs.position, parentBody: n.parentElement === document.body, cover: cover ? (cover.id ? '#' + cover.id : cover.className || cover.tagName) : null, scrollY: Math.round(scrollY), max: Math.round(document.documentElement.scrollHeight - innerHeight) };
};
const problem = (m) => {
  if (m.missing) return 'barra não existe';
  if (m.hidden) return 'barra escondida';
  if (m.position !== 'fixed') return `position ${m.position}`;
  if (!m.parentBody) return 'barra fora do <body>';
  if (Math.abs(m.bottom - m.expect) > 1) return `barra termina em ${m.bottom}px, rodapé em ${m.expect}px (subiu ${Math.round(m.expect - m.bottom)}px)`;
  if (m.height > 140) return `barra alta demais (${m.height}px)`;
  if (m.cover) return `algo cobre a barra: ${m.cover}`;
  return null;
};

async function audit(name) {
  const type = pw[name];
  let browser;
  try { browser = await type.launch(); } catch (e) { fail(`${name}: navegador não abriu (${e.message.split('\n')[0]})`); return; }
  const ctx = await browser.newContext({ ...pw.devices['iPhone 13'], locale: 'pt-BR', timezoneId: 'America/Recife' });
  await ctx.addInitScript(() => { const k = 'studio-karina:prefs'; if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify({ onboarded: true })); });
  const page = await ctx.newPage();
  const closeSheets = async () => { for (let i = 0; i < 5 && await page.locator('.sheet-backdrop').count(); i++) { await page.keyboard.press('Escape'); await page.waitForTimeout(150); } };

  // primeira abertura (banco vazio, programação automática sendo criada)
  await page.goto(BASE);
  await page.waitForSelector('#opening', { state: 'detached', timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(1200); await closeSheets();
  const first = await page.evaluate(MEASURE); const p0 = problem(first);
  if (p0) fail(`${name} primeira abertura: ${p0}`); else pass(`${name} primeira abertura: barra no rodapé (${first.bottom}px de ${first.expect}px)`);

  for (const hash of SCREENS) {
    await page.evaluate((h) => { location.hash = h; }, hash);
    await page.waitForTimeout(900); await closeSheets();
    let steps = 0; let bad = null; let m;
    for (let i = 0; i < 60; i++) {
      m = await page.evaluate(MEASURE); steps++;
      const p = problem(m); if (p) { bad = `${p} (rolagem ${m.scrollY}px)`; break; }
      if (m.scrollY >= m.max) break;
      await page.evaluate(() => window.scrollBy(0, 420)); await page.waitForTimeout(90);
    }
    // de volta ao topo de uma vez (rolagem rápida)
    if (!bad) { await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(120); const p = problem(await page.evaluate(MEASURE)); if (p) bad = `${p} (depois de voltar ao topo)`; }
    const safe = hash.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'inicio';
    await page.screenshot({ path: path.join(OUT, `barra-${name}-${safe}.png`) });
    if (bad) fail(`${name} ${hash}: ${bad}`); else pass(`${name} ${hash}: barra no rodapé em ${steps} posições de rolagem até o fim`);
  }

  // Defeito do iPhone: tela deslocada 334px depois que o teclado fecha. O guardião precisa corrigir.
  await page.evaluate((h) => { location.hash = h; }, '#/'); await page.waitForTimeout(900); await closeSheets();
  await page.evaluate(() => window.scrollBy(0, 900)); await page.waitForTimeout(200);
  const sim = await page.evaluate(async () => {
    const real = window.visualViewport;
    const fake = new EventTarget();
    Object.assign(fake, { offsetTop: 334, offsetLeft: 0, height: innerHeight, width: innerWidth, scale: 1, pageTop: scrollY + 334, pageLeft: 0 });
    try { Object.defineProperty(window, 'visualViewport', { configurable: true, get: () => fake }); } catch { window.visualViewport = fake; }
    const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
    window.dispatchEvent(new Event('scroll')); await wait(150);
    const n = document.querySelector('.bottomnav').getBoundingClientRect();
    const fixed = { bottom: Math.round(n.bottom), expect: Math.round(334 + innerHeight) };
    // com o teclado aberto (campo focado) o guardião não interfere
    const inp = document.createElement('input'); inp.style.cssText = 'position:absolute;top:0;left:0;opacity:0'; document.body.appendChild(inp); inp.focus(); await wait(150);
    const typing = Math.round(document.querySelector('.bottomnav').getBoundingClientRect().bottom);
    inp.blur(); inp.remove();
    try { Object.defineProperty(window, 'visualViewport', { configurable: true, get: () => real }); } catch { window.visualViewport = real; }
    await wait(1200); window.dispatchEvent(new Event('scroll')); await wait(150);
    const back = Math.round(document.querySelector('.bottomnav').getBoundingClientRect().bottom);
    return { fixed, typing, back, natural: innerHeight, fixes: window.__kxNavGuard?.fixes || 0 };
  });
  await page.screenshot({ path: path.join(OUT, `barra-${name}-defeito-iphone-corrigido.png`) });
  if (Math.abs(sim.fixed.bottom - sim.fixed.expect) > 1) fail(`${name} defeito do iPhone simulado: barra em ${sim.fixed.bottom}px, deveria estar em ${sim.fixed.expect}px`);
  else pass(`${name} defeito do iPhone simulado (tela deslocada 334px): guardião devolveu a barra ao rodapé`);
  if (Math.abs(sim.typing - sim.natural) > 1) fail(`${name} teclado aberto: guardião mexeu na barra (${sim.typing}px)`);
  else pass(`${name} teclado aberto: guardião não interfere`);
  if (Math.abs(sim.back - sim.natural) > 1) fail(`${name} depois do defeito: barra em ${sim.back}px, rodapé em ${sim.natural}px`);
  else pass(`${name} tela normal de novo: correção desfeita, barra no rodapé`);

  // Alguém tenta tirar a barra do <body> (por exemplo, colocando dentro do conteúdo que rola): o guardião devolve
  const re = await page.evaluate(async () => {
    const n = document.querySelector('.bottomnav'); document.querySelector('#view').appendChild(n);
    await new Promise((ok) => setTimeout(ok, 1700));
    return n.parentElement === document.body;
  });
  if (!re) fail(`${name}: barra tirada do <body> não voltou`); else pass(`${name}: barra tirada do <body> volta sozinha`);
  await browser.close();
}

for (const b of BROWSERS) await audit(b);
fs.writeFileSync(path.join(OUT, 'auditor-barra.txt'), log.join('\n') + '\n');
console.log(failed ? `\nAUDITOR DA BARRA REPROVOU (${failed}). REGRA: a barra de navegação fica SEMPRE presa embaixo (REGRAS.md).` : '\nAuditor da barra aprovado: barra sempre presa embaixo.');
process.exit(failed ? 1 : 0);
