import test from 'node:test';
import assert from 'node:assert/strict';
import { CODIGO, crearDetector, flechaDeDesliz, flechaDeTecla } from '../js/primos/codigo-flechas.js';
import { estadoDeDesbloqueo, primosDesbloqueados } from '../js/primos/desbloqueo.js';
import { limpiarPrimos, primosNuevos } from '../js/estado/modelo.js';
import { PRIMOS } from '../data/primos.js';

test('el código de flechas se reconoce aunque antes haya flechas de más', () => {
  const pulsar = crearDetector();
  const hechas = ['derecha', 'arriba', ...CODIGO].map(pulsar);
  assert.equal(hechas.at(-1), true);
  assert.equal(hechas.filter(Boolean).length, 1);
});

test('un código a medias o con una flecha cambiada no libera nada', () => {
  const pulsar = crearDetector();
  const mal = [...CODIGO.slice(0, -1), 'arriba'];
  assert.equal(mal.some(pulsar), false);
});

test('flechas del teclado y deslices del dedo', () => {
  assert.equal(flechaDeTecla({ key: 'ArrowUp' }), 'arriba');
  assert.equal(flechaDeTecla({ key: 'ArrowUp', ctrlKey: true }), null);
  assert.equal(flechaDeTecla({ key: 'a' }), null);
  assert.equal(flechaDeDesliz(5, -10), null);
  assert.equal(flechaDeDesliz(10, -90), 'arriba');
  assert.equal(flechaDeDesliz(-90, 20), 'izquierda');
});

test('con el código usado están los 13 primos, y el perfil guardado lo recuerda', () => {
  const primos = { ...primosNuevos(), todos: true };
  assert.equal(limpiarPrimos(primos).todos, true);
  assert.equal(limpiarPrimos(primosNuevos()).todos, undefined);
  const estado = estadoDeDesbloqueo({ primos: limpiarPrimos(primos), unidadesCompletas: [] });
  assert.equal(primosDesbloqueados(estado).length, PRIMOS.length);
});
