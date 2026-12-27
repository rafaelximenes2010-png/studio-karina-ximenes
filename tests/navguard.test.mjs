// Auditor da barra de navegação (parte 1 de 3): o cálculo do guardião e as regras fixas do código.
// Regra: a barra de baixo fica SEMPRE presa no rodapé da tela. Ver REGRAS.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { navShift } from '../js/lib/navguard.js';
import { auditNavSource } from '../scripts/check-nav.mjs';

const vv = (offsetTop, height, scale = 1) => ({ offsetTop, height, scale });

test('barra no lugar: guardião não mexe', () => {
  assert.deepEqual(navShift({ natural: 844, vv: vv(0, 844) }), { bottom: 0, top: 0 });
  assert.deepEqual(navShift({ natural: 830, gap: 14, vv: vv(0, 844) }), { bottom: 0, top: 0 }); // computador: 14px do rodapé
});
test('defeito do iPhone (tela deslocada depois do teclado): barra volta para o rodapé', () => {
  // print do Rafael: tela de 852px, deslocada 334px; sem correção a barra termina em 518px
  assert.deepEqual(navShift({ natural: 852, vv: vv(334, 852) }), { bottom: 334, top: 334 });
});
test('defeito do iPhone (tela encolhida sem teclado): barra desce até o rodapé real', () => {
  assert.deepEqual(navShift({ natural: 744, vv: vv(0, 744), tallest: 812 }), { bottom: 68, top: 0 });
});
test('teclado aberto ou zoom com os dedos: guardião não interfere', () => {
  assert.deepEqual(navShift({ natural: 852, vv: vv(334, 518), typing: true }), { bottom: 0, top: 0 });
  assert.deepEqual(navShift({ natural: 852, vv: vv(100, 400, 2) }), { bottom: 0, top: 0 });
});
test('diferença de 1px é arredondamento, não defeito', () => {
  assert.deepEqual(navShift({ natural: 843.4, vv: vv(0, 844) }), { bottom: 0, top: 0 });
});
test('código do app segue a regra da barra presa embaixo', () => {
  const problems = auditNavSource();
  assert.deepEqual(problems, [], problems.join('\n'));
});
