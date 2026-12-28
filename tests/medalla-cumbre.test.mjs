import test from 'node:test';
import assert from 'node:assert/strict';
import { medallaPorId } from '../js/gamificacion/medallas.js';
import { unidadesDeZona } from '../data/unidades.js';

test('la medalla de la cumbre pide toda la superaventura', () => {
  const ids = unidadesDeZona('superaventura').map((u) => u.id);
  const con = (unidadesCompletas) => medallaPorId('cumbre').cumple({ perfil: { unidadesCompletas } });
  assert.equal(con(ids.slice(0, -1)), false);
  assert.equal(con(ids), true);
});
