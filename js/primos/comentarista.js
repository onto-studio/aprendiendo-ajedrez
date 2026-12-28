// El comentarista de un primo: decide cuándo habla y qué dice, según lo que hizo el niño. Lógica pura (sin DOM ni motores).
//   - Comenta cada jugada del niño: si fue buena, neutra o floja, y quién va ganando en la posición (las dos cosas las
//     mide el juez; sin juez solo se notan el jaque y la captura de la dama).
//   - Un jaque o capturarle la dama se dicen antes que la calidad de la jugada.
//   - Tras SEGUIDAS_FLOJAS jugadas flojas seguidas el tono se vuelve más protector (nunca más burlón).
// Los errores no castigan: el primo da una idea, no un reproche.
import { PosicionAjedrez } from '../reglas/posicion.js';

export const CADA_CUANTAS = 1;
export const SEGUIDAS_FLOJAS = 3;
/** Hasta esta pérdida (en centésimas de peón) una jugada se celebra como buena; de ahí a "floja" es neutra. */
export const PERDIDA_BUENA = 30;
/** Desde esta ventaja (peón y medio) se dice que uno de los dos va ganando. */
export const VENTAJA_CLARA = 150;

/** Cómo se pone la cara del primo en cada momento (estados de css/avatar.css). */
export const ESTADO_DE = {
  saludo: 'contento', desbloqueo: 'celebrando', jaque: 'sorprendido', capturaDama: 'sorprendido', muyBuena: 'contento',
  muyMala: 'animando', protector: 'animando', buena: 'contento', neutra: 'contento', floja: 'animando', ventajaNino: 'contento', ventajaPrimo: 'contento', parejo: 'contento',
  gana: 'celebrando', pierde: 'contento', tablas: 'contento', rendida: 'animando', revancha: 'contento',
};

/** Cuando Capi diría una frase de sus bancos (al tocarlo, o tras 20 s sin jugar), el primo dice una de las suyas. */
export const MOMENTO_DE_BANCO = { animando: 'protector', sorprendido: 'muyBuena', contento: 'saludo' };

const cuentaDama = (fen, letra) => [...fen.split(' ')[0]].filter((c) => c === letra).length;

/** Lo que se nota de una jugada del niño sin necesidad de un motor: ¿dio jaque? ¿le capturó la dama al primo? */
export function describirJugada({ fenAntes, fenDespues, colorNino }) {
  const damaDelRival = colorNino === 'w' ? 'q' : 'Q';
  return {
    jaque: PosicionAjedrez.desdeFen(fenDespues).enJaque(),
    capturaDama: cuentaDama(fenDespues, damaDelRival) < cuentaDama(fenAntes, damaDelRival),
  };
}

export class Comentarista {
  /** @param {{dialogos:Record<string,string[]>, azar?:()=>number, cada?:number}} o */
  constructor({ dialogos, azar = Math.random, cada = CADA_CUANTAS }) {
    Object.assign(this, { dialogos, azar, cada });
    this.jugadasSinHablar = cada - 1; // la primera jugada que lo merezca ya puede comentarse
    this.flojasSeguidas = 0;
    this.ultima = new Map(); // momento -> índice de la última frase, para no repetirla
  }

  /** Una frase del momento, sin repetir la anterior. */
  frase(momento) {
    const banco = this.dialogos[momento];
    if (!banco?.length) return '';
    const anterior = this.ultima.get(momento);
    // se sortea entre las demás y se salta la anterior: nunca se repite y nunca se queda dando vueltas
    let i = Math.floor(this.azar() * (anterior === undefined || banco.length < 2 ? banco.length : banco.length - 1));
    if (anterior !== undefined && banco.length > 1 && i >= anterior) i += 1;
    this.ultima.set(momento, i);
    return banco[i];
  }

  /** `{ momento, frase, estado }` listo para decir, para momentos fuera de la partida (saludo, final...). */
  decir(momento) {
    return { momento, frase: this.frase(momento), estado: ESTADO_DE[momento] };
  }

  /** Lo que diría ante una frase de banco de Capi (tocarlo, 20 s sin jugar). */
  deBanco(banco) {
    return this.frase(MOMENTO_DE_BANCO[banco] ?? 'saludo');
  }

  /**
   * Tras una jugada del niño. Devuelve qué decir, o null si calla.
   * @param {{jaque?:boolean, capturaDama?:boolean, tipo?:'muyBuena'|'normal'|'floja'|'muyMala', perdida?:number, ventaja?:number}} jugada
   *   `tipo`, `perdida` y `ventaja` faltan si no hay quien juzgue; `ventaja` es en centésimas de peón a favor del niño
   * @param {{puedeHablar?:boolean}} [o]  falso si la partida ya terminó o el niño ya movió otra vez (el comentario llegaría viejo)
   */
  tras({ jaque = false, capturaDama = false, tipo, perdida, ventaja } = {}, { puedeHablar = true } = {}) {
    this.jugadasSinHablar += 1;
    if (tipo === 'floja' || tipo === 'muyMala') this.flojasSeguidas += 1;
    else if (tipo) this.flojasSeguidas = 0;

    const protector = this.flojasSeguidas >= SEGUIDAS_FLOJAS;
    const momento = jaque ? 'jaque' : capturaDama ? 'capturaDama' : protector ? 'protector' : tipo === 'normal' ? (perdida <= PERDIDA_BUENA ? 'buena' : 'neutra') : tipo ?? null;
    if (protector) this.flojasSeguidas = 0; // el aliento se da una vez, no en cada jugada
    if (!momento || !puedeHablar || this.jugadasSinHablar < this.cada) return null;
    this.jugadasSinHablar = 0;
    const dicho = this.decir(momento);
    if (ventaja !== undefined) {
      const quien = ventaja >= VENTAJA_CLARA ? 'ventajaNino' : ventaja <= -VENTAJA_CLARA ? 'ventajaPrimo' : 'parejo';
      dicho.frase = [dicho.frase, this.frase(quien)].filter(Boolean).join(' ');
    }
    return dicho;
  }

  /** Al terminar la partida (siempre habla). `resultado` es el del niño: 'gana' | 'pierde' | 'tablas'. */
  alFinal(resultado, motivo) {
    if (motivo === 'rendida') return this.decir('rendida');
    return this.decir({ gana: 'pierde', pierde: 'gana', tablas: 'tablas' }[resultado] ?? 'tablas'); // si el niño gana, el primo "pierde"
  }
}
