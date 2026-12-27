// Filtro dos pensadores (FILTRO.md): toda frase automática do app precisa passar.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PHRASES, REVISADAS, phraseById } from '../js/lib/content.js';
import { composeFromTheme } from '../js/lib/compose.js';
import { COMPARES } from '../js/lib/compare.js';
import { checarFrase, FILTRO_PROMPT } from '../js/lib/filtro.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const falhas = (lista) => lista.map(([onde, t, credit]) => [onde, t, checarFrase(t, { credit })]).filter(([, , m]) => m.length);
const msg = (f) => f.map(([o, t, m]) => `${o}: "${t}" → ${m.join(', ')}`).join('\n');

test('filtro reprova autoajuda, relativismo, culto ao eu e promessas', () => {
  for (const t of ['Acredite em você e tudo vai dar certo.', 'Cada um tem a sua verdade, respeite a sua.', 'Proteja a sua energia acima de tudo.', 'Você é suficiente do jeito que é, sempre.', 'A terapia vai curar a sua ansiedade em 5 sessões.', '"A vida sempre tem sentido" — Viktor Frankl'])
    assert.ok(checarFrase(t).length, t);
  assert.deepEqual(checarFrase('Mesmo diante da dor, ainda é possível escolher a atitude com que se caminha.'), []);
});
test('banco de frases passa no filtro', () => {
  const lista = PHRASES.filter((p) => !p.custom).flatMap((p) => [[p.id, p.text, p.credit], ...(p.items || []).filter((x) => x.length >= 15).map((x) => [p.id + ' (item)', x])]);
  assert.equal(msg(falhas(lista)), '');
});
test('banco de frases sem repetição', () => {
  const seen = new Map();
  for (const p of PHRASES) { assert.ok(!seen.has(p.text), `repetida: ${p.text} (${seen.get(p.text)} e ${p.id})`); seen.set(p.text, p.id); }
});
test('frases trocadas: o texto antigo não volta e o id continua no mesmo lugar', () => {
  for (const [id, old] of Object.entries(REVISADAS)) {
    const p = phraseById(id); assert.ok(p, id); assert.notEqual(p.text, old, id);
    assert.ok(!PHRASES.some((x) => x.text === old), old);
  }
});
test('modo sem IA (fórmulas por tema) passa no filtro', () => {
  const temas = ['ansiedade', 'luto', 'família', 'sentido', 'fé', 'sono', 'trauma', 'abuso', 'café da manhã', 'Natal', 'gratidão', 'perdão', 'casamento', 'recomeço', 'pôr do sol', 'autoestima'];
  const lista = temas.flatMap((th) => { const c = composeFromTheme(th); return [...c.phrases.map((p) => ['tema ' + th, p.text]), ['legenda ' + th, c.text]]; });
  assert.equal(msg(falhas(lista)), '');
});
test('comparativos passam no filtro', () => {
  assert.equal(msg(falhas(COMPARES.map((c) => [c.id, c.close]))), '');
});
test('Frankie (IA) recebe o filtro no prompt e no lote semanal', () => {
  const worker = fs.readFileSync(path.join(ROOT, 'worker/ai-worker.js'), 'utf8');
  assert.ok(worker.includes(FILTRO_PROMPT), 'worker/ai-worker.js precisa conter o FILTRO_PROMPT de js/lib/filtro.js (copie o texto atualizado)');
  const weekly = fs.readFileSync(path.join(ROOT, 'js/lib/weekly.js'), 'utf8');
  assert.match(weekly, /FILTRO_PROMPT/); assert.match(weekly, /passaNoFiltro/);
});
