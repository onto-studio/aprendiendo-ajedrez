// El código secreto que libera a todos los primos: flechas del teclado, o deslizar el dedo en el celular.
// Lógica pura (sin DOM ni almacenamiento): se prueba con Node.

export const CODIGO = ['arriba', 'arriba', 'abajo', 'abajo', 'izquierda', 'derecha', 'izquierda', 'derecha'];
export const DESLIZ_MINIMO = 40; // px: menos que eso es un toque, no un desliz

const TECLAS = { ArrowUp: 'arriba', ArrowDown: 'abajo', ArrowLeft: 'izquierda', ArrowRight: 'derecha' };

export function flechaDeTecla(ev) {
  if (ev.altKey || ev.ctrlKey || ev.metaKey || ev.repeat) return null;
  return TECLAS[ev.key] ?? null;
}

/** La flecha que dibuja el dedo al moverse (dx, dy) píxeles, o null si casi no se movió. */
export function flechaDeDesliz(dx, dy) {
  if (Math.max(Math.abs(dx), Math.abs(dy)) < DESLIZ_MINIMO) return null;
  if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? 'derecha' : 'izquierda';
  return dy > 0 ? 'abajo' : 'arriba';
}

/** @returns {(flecha:string)=>boolean} recibe flechas de a una; devuelve true cuando las últimas forman el código. */
export function crearDetector(codigo = CODIGO) {
  let ultimas = [];
  return (flecha) => {
    ultimas = [...ultimas, flecha].slice(-codigo.length);
    if (ultimas.length < codigo.length || !codigo.every((f, i) => ultimas[i] === f)) return false;
    ultimas = [];
    return true;
  };
}
