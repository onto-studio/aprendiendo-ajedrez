// Línea: una apertura o una partida clásica, comentada por Capi. Dos modos:
//   Mira      → "Siguiente" avanza un paso (varias jugadas) y Capi explica; las otras ideas salen como botones en su globo.
//   De memoria → el jugador lleva un color y repite las jugadas; el rival contesta solo (js/sesion/linea.js).
// En las partidas modelo, un paso con `reto` es una táctica: "Siguiente" no la muestra, la tiene que jugar el jugador.
import { h, esperar } from '../../ui/dom.js';
import { icono } from '../../ui/iconos.js';
import { botonAccion } from '../../ui/botones.js';
import { leerFen } from '../../reglas/casillas.js';
import { expandir } from '../../reglas/selectores.js';
import { compilarLinea, ladoDe, textoNotacion } from '../../reglas/linea.js';
import { PosicionAjedrez } from '../../reglas/posicion.js';
import { SesionLinea } from '../../sesion/linea.js';
import { MAX_ESTRELLAS } from '../../gamificacion/estrellas.js';
import { TEXTOS_LINEA as T } from '../../textos/linea.js';
import { crearCajaTablero } from '../cajaTablero.js';

const INTRO = -1; // el "paso" antes de la primera jugada
const PAUSA_ENTRE_JUGADAS = 180; // ms
const PAUSA_EN_MODELO = 800; // ms: en la partida modelo se tiene que ver cada jugada

export function crearLinea(slide, ctx) {
  const linea = compilarLinea(slide);
  const lado = ladoDe(slide);
  const { tablero, caja } = crearCajaTablero(ctx, undefined);
  tablero.orientar(lado === 'b');

  const cabecera = slide.cabecera ? h('p', { class: 'linea-cabecera' }, slide.cabecera) : null;
  const notacion = h('p', { class: 'linea-notacion', 'aria-label': T.notacionAria, 'aria-live': 'off' });
  const barra = h('div', { class: 'linea-barra' });
  const el = h('div', { class: slide.modelo ? 'linea modelo' : 'linea' }, cabecera, caja, notacion, barra);

  let modo = 'ver'; // 'ver' | 'jugar'
  let paso = INTRO;
  let variante = null; // la que se está viendo, o null
  let generacion = 0; // al cambiar de paso, lo que quedó a medias se cancela solo
  let sesion = null;
  let terminada = null; // resultado de la práctica de esta visita
  let reto = null; // táctica esperando la jugada: { k, tropiezos }
  const superados = new Set(); // tácticas ya jugadas en esta visita

  // ---------- el tablero ----------
  const fenDelPaso = (k) => (k === INTRO ? linea.fenInicial : linea.jugadas[linea.pasos[k].hasta - 1].fenDespues);
  const jugadasHasta = (k) => (k === INTRO ? [] : linea.jugadas.slice(0, linea.pasos[k].hasta));

  function ponerNotacion(jugadas) {
    notacion.textContent = jugadas.length ? textoNotacion(jugadas) : T.sinJugadas;
    notacion.scrollTop = notacion.scrollHeight;
  }

  /** Marca la última jugada y dibuja lo que pide el paso ("hacer": marcar y flechas). */
  function decorar(jugadas, hacer = []) {
    tablero.limpiar();
    const ultima = jugadas.at(-1)?.desc;
    if (ultima) tablero.marcar([ultima.from, ultima.to], 'ultima');
    for (const a of hacer) {
      if (a.marcar !== undefined) tablero.marcar(expandir(a.marcar), a.tipo);
      else if (a.flecha) tablero.flecha(a.flecha[0], a.flecha[1]);
    }
  }

  /** Juega `jugadas` en el tablero una tras otra (animadas); se corta si el jugador ya cambió de paso. */
  async function jugarAnimado(jugadas, mia) {
    for (const j of jugadas) {
      if (mia !== generacion) return false;
      ctx.sonido.reproducir(j.desc.captured ? 'capturar' : 'mover');
      await tablero.aplicar(j.desc);
      if (ctx.animar && mia === generacion) await esperar(slide.modelo ? PAUSA_EN_MODELO : PAUSA_ENTRE_JUGADAS);
    }
    return mia === generacion;
  }

  // ---------- Capi: el texto del paso y sus "otras ideas" ----------
  function decirPaso(k) {
    const texto = k === INTRO ? (slide.intro ?? slide.titulo) : linea.pasos[k].di;
    const otras = k === INTRO ? [] : linea.pasos[k].variantes;
    ctx.avatar.decir(texto, {
      estado: 'atento',
      acciones: otras.map((v) => ({ texto: v.nombre, icono: 'ojo', onClick: () => verVariante(k, v) })),
    });
  }

  /** Va al paso `k`. Si avanza un solo paso, anima sus jugadas; si no, coloca la posición de golpe. */
  async function irA(k, { animado = false } = {}) {
    const anterior = paso;
    soltarReto();
    if (animado && k === anterior + 1 && linea.pasos[k]?.reto && !superados.has(k)) { plantearReto(k); return; }
    const mia = ++generacion;
    variante = null;
    paso = k;
    ponerNotacion(jugadasHasta(k));
    decirPaso(k);
    pintarBarra();
    if (animado && k === anterior + 1 && k > INTRO) {
      tablero.poner(leerFen(fenDelPaso(k - 1)).piezas);
      decorar(jugadasHasta(k - 1));
      const completo = await jugarAnimado(linea.jugadas.slice(linea.pasos[k].desde, linea.pasos[k].hasta), mia);
      if (!completo) return;
    } else {
      tablero.poner(leerFen(fenDelPaso(k)).piezas);
    }
    decorar(jugadasHasta(k), linea.pasos[k]?.hacer);
    ctx.refrescar();
  }

  // ---------- las tácticas de la partida modelo ----------
  const jugadaDelReto = () => linea.jugadas[linea.pasos[reto.k].desde];

  function plantearReto(k) {
    generacion++;
    reto = { k, tropiezos: 0 };
    const jugada = linea.jugadas[linea.pasos[k].desde];
    const pos = PosicionAjedrez.desdeFen(jugada.fenAntes);
    tablero.poner(leerFen(jugada.fenAntes).piezas);
    decorar(jugadasHasta(k - 1));
    ponerNotacion(jugadasHasta(k - 1));
    tablero.modoToque = false;
    tablero.habilitado = true;
    tablero.puedeSeleccionar = (sq) => !!reto && pos.piezas.get(sq)?.c === lado;
    tablero.onSeleccion = (sq) => tablero.seleccionar(sq, pos.movimientosDe(sq));
    tablero.onIntento = (from, to) => intentarReto(pos, from, to);
    tablero.onToque = () => {};
    ctx.avatar.onAyuda = decirReto;
    decirReto();
    pintarBarra();
    ctx.refrescar();
  }

  // los botones "Pista" y "Muéstrame" van solo debajo del tablero: en el globo no caben en un celular
  const decirReto = () => ctx.avatar.decir(T.reto(lado), { estado: 'pensando' });

  function marcarReto(conFlecha) {
    const { from, to } = jugadaDelReto().desc;
    tablero.quitarMarcas('pista');
    tablero.quitarFlechas();
    tablero.marcar(from, 'pista');
    if (conFlecha) { tablero.marcar(to, 'pista'); tablero.flecha(from, to); }
  }

  function pistaDelReto() {
    if (!reto) return;
    reto.tropiezos++;
    marcarReto(reto.tropiezos >= 2);
    ctx.avatar.decir(reto.tropiezos >= 2 ? T.pistaFlecha : T.pistaPieza, { estado: 'pensando' });
  }

  function intentarReto(pos, from, to) {
    if (!reto) return false;
    const { desc } = jugadaDelReto();
    if (from === desc.from && to === desc.to) { resolverReto(); return true; }
    const legal = pos.movimientos().some((m) => m.from === from && m.to === to);
    ctx.sonido.reproducir('error');
    tablero.sacudir(from);
    if (!legal) { ctx.avatar.decir(T.ilegal, { estado: 'atento' }); return false; }
    reto.tropiezos++;
    ctx.avatar.decir(T.retoFallo[(reto.tropiezos - 1) % T.retoFallo.length], { estado: 'animando' });
    if (reto.tropiezos >= 2) marcarReto(reto.tropiezos >= 3);
    return false;
  }

  function soltarReto() {
    if (!reto) return;
    reto = null;
    tablero.puedeSeleccionar = () => false;
    tablero.onIntento = () => false;
    tablero.onSeleccion = () => {};
    tablero.seleccionar(null);
    tablero.quitarMarcas('pista');
    tablero.quitarFlechas();
    ctx.avatar.onAyuda = ctx.ayudaPorDefecto;
  }

  /** Juega la táctica (la encontró el jugador o pidió verla) y sigue con el resto del paso. */
  async function resolverReto() {
    if (!reto) return;
    const { k } = reto;
    soltarReto();
    superados.add(k);
    const mia = ++generacion;
    paso = k;
    ponerNotacion(jugadasHasta(k));
    decirPaso(k);
    pintarBarra();
    ctx.refrescar();
    const completo = await jugarAnimado(linea.jugadas.slice(linea.pasos[k].desde, linea.pasos[k].hasta), mia);
    if (!completo) return;
    decorar(jugadasHasta(k), linea.pasos[k].hacer);
    ctx.refrescar();
  }

  async function verVariante(k, v) {
    const mia = ++generacion;
    variante = v;
    tablero.poner(leerFen(fenDelPaso(k)).piezas);
    decorar(jugadasHasta(k));
    ponerNotacion([...jugadasHasta(k), ...v.jugadas]);
    const otras = linea.pasos[k].variantes;
    ctx.avatar.decir(v.di, {
      estado: 'atento',
      acciones: [
        { texto: T.volverALaPartida, icono: 'repetir', principal: true, onClick: () => irA(k) },
        ...otras.filter((o) => o !== v).map((o) => ({ texto: o.nombre, icono: 'ojo', onClick: () => verVariante(k, o) })),
      ],
    });
    pintarBarra();
    if (await jugarAnimado(v.jugadas, mia)) decorar([...jugadasHasta(k), ...v.jugadas]);
    ctx.refrescar();
  }

  // ---------- practicar de memoria ----------
  function empezarMemoria() {
    generacion++;
    variante = null;
    terminada = null;
    modo = 'jugar';
    ponerNotacion([]);
    tablero.poner(leerFen(linea.fenInicial).piezas);
    tablero.limpiar();
    sesion = new SesionLinea({
      linea, lado, id: slide.id, tablero, avatar: ctx.avatar, sonido: ctx.sonido,
      alJugada: (hechas) => ponerNotacion(linea.jugadas.slice(0, hechas)),
      alCambiar: () => { pintarBarra(); ctx.refrescar(); },
      alTerminar: (res) => {
        terminada = res;
        ctx.resueltos.set(res.id, res);
        ctx.almacen.guardarEjercicio(res.id, res);
        ctx.almacen.registrarJuego(); // racha diaria
      },
    });
    ctx.avatar.onAyuda = ofrecerAyuda;
    pintarBarra();
    sesion.iniciar();
    ctx.refrescar();
  }

  function salirDeMemoria() {
    sesion?.destruir();
    sesion = null;
    modo = 'ver';
    ctx.avatar.onAyuda = ctx.ayudaPorDefecto;
    irA(paso);
  }

  const enCurso = () => !!sesion && !sesion.terminada;
  const ofrecerAyuda = () => ctx.avatar.decir(enCurso() ? T.ayudaOfrecida : slide.modelo ? (slide.intro ?? slide.titulo) : T.empezarMemoria(lado), {
    estado: 'atento',
    acciones: enCurso() ? [
      { texto: T.pista, icono: 'pista', onClick: () => sesion.pedirPista() },
      { texto: T.muestrame, icono: 'ojo', principal: true, onClick: () => sesion.mostrar() },
    ] : [],
  });

  // ---------- botones de debajo del tablero ----------
  const ICONOS_BOTON = { memoria: 'repetir', voltear: 'voltear', pista: 'pista', muestrame: 'ojo', salir: 'cerrar' };
  const boton = (texto, id, onClick, opciones = {}) => botonAccion(ICONOS_BOTON[id], texto, onClick, { ...opciones, rol: id });

  const estrellas = (n) => h('span', { class: 'linea-estrellas', 'aria-hidden': 'true' },
    Array.from({ length: MAX_ESTRELLAS }, (_, i) => h('span', { class: i < n ? 'llena' : 'vacia' }, icono(i < n ? 'estrella' : 'estrella-vacia', 24))));

  function voltear() {
    tablero.orientar(!tablero.voltea);
    if (variante || reto) return;
    decorar(jugadasHasta(paso), linea.pasos[paso]?.hacer);
  }

  function pintarBarra() {
    const previa = ctx.almacen.estrellasDe(slide.id);
    if (modo === 'jugar') {
      barra.replaceChildren(...[
        boton(T.pista, 'pista', () => sesion.pedirPista(), { habilitado: enCurso() && !sesion.ocupado }),
        boton(T.muestrame, 'muestrame', () => sesion.mostrar(), { habilitado: enCurso() && !sesion.ocupado }),
        terminada ? estrellas(terminada.estrellas) : null,
        boton(T.volverAVer, 'salir', salirDeMemoria)].filter(Boolean)); // replaceChildren escribiria "null" como texto
    } else if (reto) {
      barra.replaceChildren(
        boton(T.pista, 'pista', pistaDelReto),
        boton(T.muestrame, 'muestrame', () => resolverReto(), { principal: true }),
        boton(T.voltear, 'voltear', voltear));
    } else {
      barra.replaceChildren(...[
        slide.modelo ? null : boton(T.deMemoria, 'memoria', empezarMemoria, { principal: true }),
        boton(T.voltear, 'voltear', voltear),
        previa ? estrellas(previa) : null].filter(Boolean));
    }
  }

  return {
    el,
    tablero,
    get interactiva() { return modo === 'jugar' || !!reto; },
    coordenadasFijas: false,
    activar() {
      ctx.avatar.temaFrases = [slide.intro ?? slide.titulo, ...linea.pasos.map((p) => p.di)];
      irA(INTRO);
    },
    avanzar() {
      if (modo === 'jugar') return false;
      if (reto) { decirReto(); return true; } // la táctica se juega (o se pide ver) antes de seguir
      if (variante) { irA(paso); return true; } // salir de la variante primero
      if (paso >= linea.pasos.length - 1) return false;
      irA(paso + 1, { animado: true });
      return true;
    },
    retroceder() {
      if (modo === 'jugar') return false;
      if (reto || variante) { irA(paso); return true; }
      if (paso <= INTRO) return false;
      irA(paso - 1);
      return true;
    },
    destruir() {
      generacion++;
      sesion?.destruir();
      ctx.avatar.onAyuda = ctx.ayudaPorDefecto;
    },
  };
}
