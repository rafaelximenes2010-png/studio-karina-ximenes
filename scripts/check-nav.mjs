// Auditor da barra de navegação (parte 2 de 3): confere no código, sem navegador, a regra fixa
// "a barra de baixo fica SEMPRE presa no rodapé da tela" (REGRAS.md). Uso: node scripts/check-nav.mjs
// Falha (código 1) se qualquer mudança quebrar a regra; o deploy do GitHub Pages não acontece.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
// propriedades que, num ancestral, fazem position: fixed rolar junto com a página
const BREAKERS = /^(-webkit-)?(transform|filter|backdrop-filter|perspective|contain|will-change|zoom|translate|rotate|scale)$/;

function depthOfNav(html) {
  const body = html.slice(html.indexOf('<body'), html.lastIndexOf('</body>'));
  const clean = body.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|noscript|style)[\s\S]*?<\/\1>/g, '');
  let depth = 0;
  for (const m of clean.matchAll(/<(\/?)([a-zA-Z][\w-]*)([^>]*)>/g)) {
    const [, close, tag, attrs] = m; const t = tag.toLowerCase();
    if (close) { depth--; continue; }
    if (t === 'nav' && /class="[^"]*\bbottomnav\b/.test(attrs)) return depth; // 1 = filha direta do <body>
    if (!VOID.has(t) && !attrs.trim().endsWith('/')) depth++;
  }
  return -1;
}

function cssRules(css) {
  const out = [];
  for (const m of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const decls = {};
    for (const d of m[2].split(';')) { const i = d.indexOf(':'); if (i > 0) decls[d.slice(0, i).trim().toLowerCase()] = d.slice(i + 1).trim(); }
    out.push({ selectors: m[1].split(',').map((s) => s.trim()).filter(Boolean), decls, text: m[2] });
  }
  return out;
}

export function auditNavSource() {
  const problems = [];
  const html = read('index.html');
  const css = read('css/app.css');
  const app = read('js/app.js');

  const d = depthOfNav(html);
  if (d !== 1) problems.push(`index.html: a <nav class="bottomnav"> precisa ser filha direta do <body> (profundidade ${d})`);
  if (!/viewport-fit=cover/.test(html)) problems.push('index.html: meta viewport precisa de viewport-fit=cover (área segura do iPhone)');

  const rules = cssRules(css);
  const main = rules.find((r) => r.selectors.includes('.bottomnav') && r.decls.position);
  if (!main) problems.push('css: regra .bottomnav com position não encontrada');
  else {
    const need = [['position', /^fixed\b/], ['bottom', /^0(px)?\b/], ['left', /^0(px)?\b/], ['right', /^0(px)?\b/], ['padding', /env\(safe-area-inset-bottom\)/], ['translate', /var\(--kx-dy-bottom/]];
    for (const [k, re] of need) if (!re.test(main.decls[k] || '')) problems.push(`css .bottomnav: ${k} precisa casar ${re} (está "${main.decls[k] || ''}")`);
    if (parseInt(main.decls['z-index'], 10) < 50 || !main.decls['z-index']) problems.push('css .bottomnav: z-index precisa ser 50 ou mais');
  }
  for (const r of rules) {
    const navSel = r.selectors.filter((s) => /\.bottomnav$/.test(s));
    if (!navSel.length) continue;
    if (r.decls.position && !/^fixed\b/.test(r.decls.position)) problems.push(`css ${navSel[0]}: position "${r.decls.position}" tira a barra do rodapé`);
    if (r.decls.top && !/^auto\b/.test(r.decls.top)) problems.push(`css ${navSel[0]}: top "${r.decls.top}" prende a barra em cima`);
    if (r.decls.bottom && !/^(0|0px|14px)(\s|$|!)/.test(r.decls.bottom)) problems.push(`css ${navSel[0]}: bottom "${r.decls.bottom}" afasta a barra do rodapé`);
    for (const k of ['margin-top', 'margin-bottom', 'inset']) if (r.decls[k]) problems.push(`css ${navSel[0]}: ${k} não pode ser usado na barra`);
  }
  // Ancestrais da barra (html, body, :root) não podem ter nada que quebre position: fixed
  const ancestor = /^(html|body|:root)((\[[^\]]*\])|(\.[\w-]+)|(:[\w-]+(\([^)]*\))?))*$/;
  for (const r of rules) {
    const sel = r.selectors.find((s) => ancestor.test(s));
    if (!sel) continue;
    for (const [k, v] of Object.entries(r.decls)) if (BREAKERS.test(k) && !/^(none|normal|auto|initial|unset)\b/.test(v)) problems.push(`css ${sel}: "${k}: ${v}" faz a barra rolar junto com a página`);
  }
  const mainView = rules.find((r) => r.selectors.includes('main#view'));
  if (!mainView || !/var\(--nav-h\)/.test(mainView.decls.padding || '') || !/env\(safe-area-inset-bottom\)/.test(mainView.decls.padding || '')) problems.push('css main#view: o espaço embaixo precisa reservar a altura da barra e a área segura');

  // JavaScript: ninguém mexe na posição da barra nem põe transform no body/html
  const walk = (dir) => fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith('.js') ? [path.join(dir, e.name)] : []));
  for (const f of walk('js')) {
    if (f.endsWith('navguard.js')) continue;
    const src = read(f);
    for (const m of src.matchAll(/(body|documentElement|\$\(['"](?:body|html)['"]\))\.style\.(transform|filter|perspective|contain|willChange|zoom|translate|webkitTransform)\b/g)) problems.push(`${f}: "${m[0]}" faz a barra rolar junto com a página`);
    for (const m of src.matchAll(/bottomnav['"`]\)[^;\n]*\.style\.(position|top|bottom|transform|translate|marginTop|marginBottom)\b/g)) problems.push(`${f}: "${m[0]}" mexe na posição da barra`);
    for (const m of src.matchAll(/\.(?:append|appendChild|prepend|insertBefore|replaceWith)\([^)]*bottomnav/g)) problems.push(`${f}: "${m[0]}" tira a barra de dentro do <body>`);
  }
  if (!/import \{ startNavGuard \} from '\.\/lib\/navguard\.js'/.test(app) || !/\n\s*startNavGuard\(\);/.test(app)) problems.push('js/app.js: o guardião da barra (startNavGuard) precisa ser ligado na abertura');
  return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const problems = auditNavSource();
  if (problems.length) { for (const p of problems) console.log('✘', p); console.log('\nREGRA: a barra de navegação fica SEMPRE presa embaixo (REGRAS.md).'); process.exit(1); }
  console.log('✔ Barra de navegação: filha direta do <body>, fixa no rodapé, área segura do iPhone, guardião ligado, nada acima dela que a faça rolar');
}
