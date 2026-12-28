import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { momentoDelDia } from '../js/ui/momento.js';

const a = (h, m = 0) => momentoDelDia(new Date(2026, 0, 15, h, m));

test('el paisaje del inicio cambia a las 7, a las 18 y a las 21', () => {
  assert.equal(a(6, 59), 'noche');
  assert.equal(a(7), 'dia');
  assert.equal(a(17, 59), 'dia');
  assert.equal(a(18), 'tarde');
  assert.equal(a(20, 59), 'tarde');
  assert.equal(a(21), 'noche');
  assert.equal(a(0), 'noche');
});

test('cada momento tiene su dibujo', () => {
  for (const m of ['dia', 'tarde', 'noche']) assert.ok(existsSync(new URL(`../assets/fondo-inicio-${m}.png`, import.meta.url)), m);
});
