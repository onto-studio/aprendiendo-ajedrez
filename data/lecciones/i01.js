// Intermedia 1: Ruy López cerrada (blancas). Sistema principal 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 d6 8.c3 O-O 9.h3
// y las tres respuestas negras más comunes: Chigorin (9…Na5), Breyer (9…Nb8) y Zaitsev (9…Bb7). Estilo de todas las líneas: peones centrales.
// Fuentes PGN de Eric (solo jugadas, los comentarios son de Capi): cursos 'GermanMC - Ruy Lopez - Masterclass Edition' (Chigorin, Breyer, Zaitsev,
// Berlinesa), 'John Emms - Easy Guide to the Ruy Lopez' (9…h6 y Zaitsev 12.a4) y 'Pavlovic - Fighting the Ruy Lopez' (Marshall).
// Cada jugada de las líneas y variantes aparece en esos PGN.
// Stockfish (prof. 16-18): las tres líneas terminan con una ventaja blanca mínima (alrededor de +0.4, posición normal); en el
// ejercicio i01-e4, 13.cxd4 es la recaptura correcta (+0.43) y las otras jugadas quedan claramente peor (-1.4 o menos).

const FEN_ANTES_BB3 = 'r1bqk2r/2ppbppp/p1n2n2/1p2p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 w kq - 0 7';
const FEN_ANTES_H3 = 'r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 1 9';
const FEN_ANTES_D4 = 'r1bq1rk1/4bppp/p2p1n2/npp1p3/4P3/2P2N1P/PPBP1PP1/RNBQR1K1 w - - 0 11';
const FEN_ANTES_CXD4 = 'r1b2rk1/2q1bppp/p2p1n2/np2p3/3pP3/2P2N1P/PPBN1PP1/R1BQR1K1 w - - 0 13';
const FEN_PLANES = 'r1bq1rk1/4bppp/p2p1n2/npp1p3/3PP3/2P2N1P/PPB2PP1/RNBQR1K1 b - - 0 11';

// Los primeros pasos son iguales en las tres líneas: se definen una vez (DRY).
const P = {
  e4: {
    san: 'e4 e5 Nf3',
    di: 'Abres con e4 y las negras pelean el centro con e5. Tu caballo sale a f3 y ataca ese peón: sacas una pieza y presionas a la vez.',
    hacer: [{ marcar: ['e4', 'e5'], tipo: 'zona' }, { flecha: ['f3', 'e5'] }],
  },
  nc6: {
    san: 'Nc6 Bb5',
    di: 'Las negras defienden e5 con Nc6. Tu alfil sale a b5 y presiona justo a ese caballo defensor. Así empieza la Ruy López, la apertura española.',
    hacer: [{ flecha: ['b5', 'c6'] }],
  },
  a6: {
    san: 'a6 Ba4',
    di: 'Con a6 las negras le preguntan al alfil qué piensa hacer. Te retiras a a4 y mantienes la presión: no hay prisa por cambiar tu mejor alfil.',
    hacer: [{ flecha: ['a4', 'c6'] }],
  },
  nf6: {
    san: 'Nf6 O-O',
    di: 'Las negras atacan e4 con Nf6. Tú enrocas: rey a salvo y torre libre para el centro. Primero la seguridad, después el ataque.',
    hacer: [{ marcar: ['g1', 'f1'], tipo: 'luz' }],
  },
  be7: {
    san: 'Be7 Re1',
    di: 'Las negras preparan su enroque con Be7. Tu torre va a e1: protege el peón de e4 y apunta al centro, donde ocurrirá lo importante.',
    hacer: [{ flecha: ['e1', 'e4'] }],
  },
  b5: {
    san: 'b5 Bb3',
    di: 'b5 echa al alfil de a4. Lo llevas a b3: sigue apuntando a f7 por la diagonal y está fuera de peligro. Es una retirada, no una derrota.',
    hacer: [{ flecha: ['b3', 'f7'] }],
  },
  d6: {
    san: 'd6 c3',
    di: 'Con d6 las negras refuerzan e5. Tú juegas c3: prepara d4 para tener dos peones en el centro y le da al alfil una casilla de huida, c2.',
    hacer: [{ marcar: ['c3', 'e4'], tipo: 'sol' }, { flecha: ['c3', 'd4'] }],
  },
  h3: {
    san: 'O-O h3',
    di: 'Las negras enrocan. h3 es una jugada de prevención: le quita la casilla g4 al alfil negro para que no clave tu caballo de f3.',
    hacer: [{ marcar: ['g4'], tipo: 'x' }],
  },
};

const BERLINESA = {
  nombre: '¿Y si 3…Nf6? (Berlinesa)',
  san: 'Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8',
  di: 'Es la Defensa Berlinesa: cambian damas muy pronto y el rey negro se queda en el centro, muy sólido. Tiene su propia lección, con las negras.',
};
const MARSHALL = {
  nombre: '¿Y si 7…O-O? (Marshall)',
  san: 'O-O c3 d5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6',
  di: 'Las negras regalan un peón a cambio de ataque: es el gambito Marshall. Tiene su propia lección en la zona avanzada.',
};

export default {
  id: 'i01',
  numero: 1,
  titulo: 'Ruy López cerrada',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Ruy López cerrada',
      texto: 'La gran apertura de maniobras: centro firme, caballos que viajan y planes largos. Con blancas.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: FEN_PLANES,
      modo: 'suelta',
      pasos: [
        { di: 'Así luce la Ruy López cerrada. Cada bando tiene su plan.', hacer: [] },
        { di: 'Tu plan: sostener el centro con los peones de e4 y d4.', hacer: [{ marcar: ['e4', 'd4'], tipo: 'zona' }] },
        { di: 'Luego mudas el caballo de b1: d2, f1 y g3, hacia el rey.', hacer: [{ flecha: ['b1', 'd2'] }, { flecha: ['d2', 'f1'] }, { flecha: ['f1', 'g3'] }] },
        { di: 'Las negras: el caballo de a5 apunta a c4 y b3.', hacer: [{ limpiar: true }, { flecha: ['a5', 'c4'] }, { flecha: ['a5', 'b3'] }] },
        { di: 'Y con c5 presionan d4 para romper tu centro.', hacer: [{ limpiar: true }, { marcar: ['c5'], tipo: 'sol' }, { flecha: ['c5', 'd4'] }] },
        { di: 'Gana quien maniobre mejor. ¡Aquí no hay prisa!', hacer: [{ reiniciar: true }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'i01-chigorin',
      titulo: 'Cerrada: 9…Na5 (Chigorin)',
      cabecera: 'Ruy López cerrada, Chigorin · Blancas · peones centrales',
      lado: 'w',
      intro: 'Tú llevas las blancas. Una de las respuestas más comunes a 9.h3 es Na5: el caballo ataca tu alfil. Verás el plan de cada bando. ¡Dale a Siguiente!',
      pasos: [
        P.e4,
        { ...P.nc6, variantes: [BERLINESA] },
        P.a6,
        P.nf6,
        P.be7,
        { ...P.b5, variantes: [MARSHALL] },
        P.d6,
        {
          ...P.h3,
          variantes: [{
            nombre: '¿Y si 9…h6?',
            san: 'h6 d4 Re8 Nbd2 Bf8 Nf1 Bd7',
            di: 'Las negras se ahorran el clavado con h6 y esperan con Re8 y Bf8. Tú sigues con d4 y llevas el caballo a f1, camino de g3.',
          }],
        },
        {
          san: 'Na5 Bc2',
          di: 'Esta es la idea de Chigorin: el caballo ataca tu alfil de b3. Te retiras a c2, desde donde sigues cuidando e4 y miras hacia h7.',
          hacer: [{ flecha: ['a5', 'b3'] }, { marcar: ['c2'], tipo: 'luz' }],
        },
        {
          san: 'c5 d4',
          di: 'Con c5 las negras ganan espacio y presionan d4. Tú juegas d4 de todos modos: el centro entra a prueba y la partida se vuelve estratégica.',
          hacer: [{ marcar: ['d4'], tipo: 'zona' }, { flecha: ['c5', 'd4'] }],
          variantes: [{
            nombre: '¿Y si 11…Nd7?',
            san: 'Nd7 Nbd2 exd4 cxd4 Nc6 d5 Nce5 a4',
            di: 'El caballo de f6 se va a d7 y, tras cambiar en d4, el de a5 vuelve a c6. Tú empujas d5 y ganas espacio; el caballo negro termina bien en e5.',
          }],
        },
        {
          san: 'Qc7 Nbd2',
          di: 'La dama negra apoya la presión sobre d4. Tú sacas el último caballo a d2: protege e4 y tiene un camino claro hacia f1 y g3.',
          hacer: [{ flecha: ['b1', 'd2'] }],
          variantes: [
            {
              nombre: '¿Y si 12…Nc6?',
              san: 'Nc6 d5 Nd8 a4 Rb8 axb5 axb5',
              di: 'Si el caballo vuelve a c6, empujas d5 y lo mandas a d8. Después abres la columna a con a4: las negras quedan algo encerradas.',
            },
            {
              nombre: '¿Y si 12…Bd7?',
              san: 'Bd7 Nf1 Nc4 b3 Nb6 Ne3 c4 Ba3',
              di: 'Con Bd7 las negras esperan. Tú sigues con tu plan, Nf1 y Ne3: el caballo se acerca a las casillas d5 y f5.',
            },
          ],
        },
        {
          san: 'cxd4 cxd4',
          di: 'Las negras cambian en d4 y tú recapturas con el peón de c3: conservas un peón firme en el centro. Ahora ambos bandos tienen plan claro.',
          hacer: [{ marcar: ['d4', 'e4'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'i01-e1', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_H3,
        objetivo: 'llega', pieza: 'h2', destino: 'h3', solucion: ['h2h3'],
        enunciado: 'Prevención: quítale la casilla g4 al alfil negro con un peón.',
        explicacion: 'h3 evita que el alfil negro clave tu caballo de f3.',
        pistas: { 'no-cumple-objetivo': 'Busca un peón del flanco de rey que vigile g4.', 'pieza-no-corresponde': 'Usa un peón: ¿cuál vigila g4?' },
      },
    },
    {
      tipo: 'linea',
      id: 'i01-breyer',
      titulo: 'Cerrada: 9…Nb8 (Breyer)',
      cabecera: 'Ruy López cerrada, Breyer · Blancas · peones centrales',
      lado: 'w',
      intro: 'Otra respuesta clásica: las negras retroceden con el caballo a b8 para reubicarlo en d7. Parece raro, pero es muy sólido. ¡Tú mantienes el centro!',
      pasos: [
        P.e4, P.nc6, P.a6, P.nf6, P.be7, P.b5, P.d6,
        {
          ...P.h3,
          variantes: [
            {
              nombre: '¿Y si 9…Bb7? (Zaitsev)',
              san: 'Bb7 d4 Re8 Nbd2 Bf8',
              di: 'El alfil sale a b7 y la torre a e8: es la defensa Zaitsev. Tienes una línea completa de ella más abajo.',
            },
            {
              nombre: '¿Y si 9…Na5?',
              san: 'Na5 Bc2 c5 d4',
              di: 'Es la defensa Chigorin: el caballo ataca tu alfil y tú lo retiras a c2. Está en la línea anterior.',
            },
          ],
        },
        {
          san: 'Nb8 d4',
          di: 'El caballo retrocede a b8 para ir luego a d7, una casilla mejor. Mientras tanto tú juegas d4: ya tienes dos peones fuertes, e4 y d4, en el centro.',
          hacer: [{ flecha: ['b8', 'd7'] }, { marcar: ['d4', 'e4'], tipo: 'zona' }],
        },
        {
          san: 'Nbd7 Nbd2',
          di: 'El caballo negro llega a d7, bien colocado. Tú desarrollas el tuyo a d2: ambos tienen sus piezas listas y la tensión central sigue.',
          hacer: [{ flecha: ['b1', 'd2'] }],
        },
        {
          san: 'Bb7 Bc2',
          di: 'El alfil negro sale a b7 y apunta a e4. Tú pones el tuyo en c2 para defender el peón y vigilar la diagonal de h7.',
          hacer: [{ flecha: ['b7', 'e4'] }, { marcar: ['c2'], tipo: 'luz' }],
          variantes: [{
            nombre: '¿Y si 12…c5?',
            san: 'c5 d5 c4 Nf1 Qc7',
            di: 'Con c5 las negras buscan jugar en el flanco de dama. Tú empujas d5 y llevas el caballo a f1 rumbo a g3: tu juego está en el flanco de rey.',
          }],
        },
        {
          san: 'Re8 Nf1',
          di: 'La torre negra apoya el centro. Tu caballo marcha a f1, y de ahí a g3 para apuntar a f5 y h5. El ritmo es de maniobras lentas, sin prisa.',
          hacer: [{ flecha: ['d2', 'f1'] }, { flecha: ['f1', 'g3'] }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i01-zaitsev',
      titulo: 'Cerrada: 9…Bb7 (Zaitsev)',
      cabecera: 'Ruy López cerrada, Zaitsev · Blancas · peones centrales',
      lado: 'w',
      intro: 'La tercera idea: las negras sacan el alfil a b7 y juegan Re8 sin apurar el caballo. Es la defensa Zaitsev. Tu plan casi no cambia: centro firme.',
      pasos: [
        P.e4, P.nc6, P.a6, P.nf6, P.be7, P.b5, P.d6,
        {
          ...P.h3,
          variantes: [{
            nombre: '¿Y si 9…Nb8? (Breyer)',
            san: 'Nb8 d4 Nbd7',
            di: 'Es la defensa Breyer, que acabas de ver. Las negras mueven dos veces el mismo caballo para reubicarlo en d7.',
          }],
        },
        {
          san: 'Bb7 d4',
          di: 'El alfil negro sale a b7 y mira a e4. Tú juegas d4 y colocas dos peones juntos en el centro: ahora e4 está más firme.',
          hacer: [{ flecha: ['b7', 'e4'] }, { marcar: ['d4', 'e4'], tipo: 'zona' }],
        },
        {
          san: 'Re8 Nbd2',
          di: 'La torre negra apoya e5 desde e8. Tú desarrollas el caballo de b1 a d2: protege e4 y puede ir a f1 y g3. Todo sigue siendo muy sólido.',
          hacer: [{ flecha: ['e8', 'e5'] }, { flecha: ['b1', 'd2'] }],
        },
        {
          san: 'Bf8 a3',
          di: 'El alfil negro retrocede a f8: libera e7 y deja la columna e para la torre. Tú juegas a3 y preparas b4, para ganar espacio en el flanco de dama.',
          hacer: [{ flecha: ['a2', 'a3'] }, { marcar: ['b4'], tipo: 'objetivo' }],
          variantes: [{
            nombre: '¿Y si 12…g6?',
            san: 'g6 Ba2 Bg7 b4',
            di: 'Con g6 las negras fianchetean el alfil en g7. Tú mandas el tuyo a a2 y avanzas b4: ganas espacio sin descuidar el centro.',
          }],
        },
        {
          san: 'h6 Bc2',
          di: 'h6 evita la clavada de Bg5. Tú retiras el alfil a c2: sigue cuidando e4 y no estorba a tus peones. Aquí cada bando tiene su plan y la lucha es larga.',
          hacer: [{ marcar: ['c2'], tipo: 'luz' }],
          variantes: [{
            nombre: '¿Y si 13…Nb8?',
            san: 'Nb8 b4 Nbd7 Bb2 g6',
            di: 'El caballo negro vuelve a b8 para ir a d7, como en la línea Breyer. Tú sigues con b4 y Bb2: las blancas tienen un poco más de espacio.',
          }],
        },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'Los pasos clave de la cerrada',
      ejercicios: [
        {
          id: 'i01-e2', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_BB3,
          objetivo: 'llega', pieza: 'a4', destino: 'b3', solucion: ['a4b3'],
          enunciado: 'Las negras echaron al alfil con b5. Retíralo a b3.',
          explicacion: 'Desde b3 el alfil sigue apuntando a f7. ¡Retirada con puntería!',
          pistas: { 'no-cumple-objetivo': 'El alfil sigue en la misma diagonal que apunta a f7.' },
        },
        {
          id: 'i01-e3', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_D4,
          objetivo: 'llega', pieza: 'd2', destino: 'd4', solucion: ['d2d4'],
          enunciado: 'Es hora de poner a prueba el centro: avanza el peón de d.',
          explicacion: 'd4 reta el centro negro y deja tus dos peones, e4 y d4, juntos.',
          pistas: { 'no-cumple-objetivo': 'El peón de d da dos pasos para plantarse en el centro.' },
        },
        {
          id: 'i01-e4', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_CXD4,
          objetivo: 'llega', pieza: 'c3', destino: 'd4', solucion: ['c3d4'],
          enunciado: 'Las negras cambiaron en d4. Recaptura con el peón de c.',
          explicacion: 'cxd4 mantiene un peón en el centro y abre la columna c.',
          pistas: { 'no-cumple-objetivo': 'Recaptura con un peón: así el centro sigue siendo tuyo.' },
        },
      ],
    },
    // Partida modelo tomada de los PGN de la carpeta de ajedrez (solo jugadas); comentarios propios, revisada con Stockfish.
    {
      tipo: 'linea',
      modelo: true,
      id: 'i01-modelo',
      titulo: 'Partida modelo: las blancas lo juntan todo en el flanco del rey',
      cabecera: 'Kasparov – Karpov, 1990 · Blancas',
      lado: 'w',
      intro: 'Kasparov y Karpov, campeonato del mundo de 1990. Las blancas presionan el centro y luego mudan las piezas al rey negro.',
      pasos: [
        { san: 'e4 e5', di: 'Blancas: el peón avanza a e4 y pelea por el centro. Negras: el peón avanza a e5 y pelea por el centro.' },
        { san: 'Nf3 Nc6', di: 'Blancas: el caballo sale a f3 y ataca al peón de e5. Negras: el caballo sale a c6 y defiende al peón de e5.' },
        { san: 'Bb5 a6', di: 'Blancas: el alfil sale a b5: una pieza más en juego. Negras: el peón avanza a la casilla a6 y ataca al alfil de b5.', hacer: [{ flecha: ['a6', 'b5'] }] },
        { san: 'Ba4 Nf6', di: 'Blancas: el alfil se aparta del ataque y va a la casilla a4. Negras: el caballo sale a f6 y ataca al peón de e4.', hacer: [{ flecha: ['f6', 'e4'] }] },
        { san: 'O-O Be7', di: 'Blancas: enrocan y el rey queda a salvo. Negras: el alfil sale a e7: una pieza más en juego.' },
        { san: 'Re1 b5', di: 'Blancas: la torre va a e1 y defiende al peón de e4. Negras: el peón avanza a b5 y ataca al alfil de a4.', hacer: [{ flecha: ['b5', 'a4'] }] },
        { san: 'Bb3 d6', di: 'Blancas: el alfil se aparta del ataque y va a b3. Negras: el peón avanza a d6 y defiende al peón de e5.' },
        { san: 'c3 O-O', di: 'Blancas: el peón avanza a c3. Negras: enrocan y el rey queda a salvo.' },
        { san: 'h3 Bb7', di: 'Blancas: el peón avanza a h3. Negras: el alfil sale a b7: una pieza más en juego.' },
        { san: 'd4 Re8', di: 'Blancas: el peón avanza a d4 y pelea por el centro. Negras: la torre va a e8.' },
        { san: 'Nbd2 Bf8', di: 'Blancas: el caballo sale a d2 y defiende al peón de e4. Negras: el alfil va a f8.' },
        { san: 'a4 h6', di: 'Blancas: el peón avanza a la casilla a4. Negras: el peón avanza a h6.' },
        { san: 'Bc2 exd4', di: 'Blancas: el alfil va a c2 y defiende al peón de e4. Negras: el peón come el peón de d4.' },
        { san: 'cxd4 Nb4', di: 'Blancas: el peón recupera en d4. Negras: el caballo va a b4.' },
        { san: 'Bb1 bxa4', di: 'Blancas: el alfil va a b1. Negras: el peón come el peón de a4.' },
        { san: 'Rxa4 a5', di: 'Blancas: la torre recupera en a4 y ataca al caballo de b4. Negras: el peón avanza a la casilla a5 y defiende al caballo de b4.' },
        { san: 'Ra3', di: 'Ra3 prepara la torre para cruzar por la tercera fila: podrá ir al centro o al flanco de rey, donde haga falta.' },
        { san: '', resumen: true, di: 'En resumen: Las blancas ponen a4 y Bc2. El caballo negro salta a b4 y la torre blanca sube por a3.' },
        { san: 'Ra6 Nh2', di: 'Negras: la torre va a la casilla a6. Blancas: el caballo va a h2.' },
        { san: 'g6 f3', di: 'f3 refuerza el centro. Kasparov tenía guardada esta idea nueva desde hacía tiempo.' },
        { san: 'Qd7 Nc4', di: 'Negras: la dama va a d7. Blancas: el caballo va a c4.' },
        { san: 'Qb5 Rc3', di: 'Rc3 coloca las piezas en armonía y le hace muy difícil a las negras liberarse con d5.' },
        { san: 'Bc8 Be3', di: 'Negras: el alfil va a c8. Blancas: el alfil sale a e3: una pieza más en juego.' },
        { san: 'Kh7 Qc1', di: 'Negras: el rey va a h7 y defiende al peón de h6. Blancas: la dama va a c1.' },
        { san: 'c6', di: 'c6 debilita el peón de d6. Kasparov consideró que aquí las negras quedaban al borde de la derrota.' },
        { san: '', resumen: true, di: 'En resumen: Nh2, f3 y Nc4 reorganizan las piezas. La torre pasa a c3 y el alfil sale a e3.' },
        { san: 'Ng4 Ng8', di: 'Blancas: el caballo va a g4 y ataca al caballo de f6. Negras: el caballo se aparta del ataque, va a g8 y defiende al peón de h6. Ojo: según la computadora, las negras tenían algo mejor: el caballo come en g4.' },
        { san: 'Bxh6 Bxh6', di: '¡Las blancas entregan el alfil en h6! Parece un error, pero abre al rey negro y después se recupera material.', hacer: [{ flecha: ['h6', 'c1'] }] },
        { san: 'Nxh6 Nxh6', di: 'Blancas: el caballo recupera en h6 y ataca al peón de f7. Negras: el caballo recupera en h6.' },
        { san: 'Nxd6 Qb6', reto: true, di: '¡Jugada clave! El caballo come el peón de d6 y ataca a la vez a la dama y a la torre. Al final sales ganando material. Negras: la dama se aparta del ataque, va a b6 y ataca al peón de d4.', hacer: [{ flecha: ['b6', 'd4'] }] },
        { san: 'Nxe8', reto: true, di: '¡Jugada clave! El caballo come la torre de e8. Al final sales ganando material.' },
        { san: '', resumen: true, di: 'En resumen: Ng4 y Bxh6: las blancas sacrifican para abrir el rey negro y recuperan material en d6 y e8.' },
        { san: 'Qxd4+ Kh1', di: 'Negras: la dama come el peón de d4 y da jaque. Blancas: el rey se aparta del ataque y va a h1.' },
        { san: 'Qd8 Rd1', di: 'Las piezas negras quedaron descoordinadas, y la dama y las torres blancas están muy fuertes.', hacer: [{ flecha: ['d1', 'd8'] }] },
        { san: 'Qxe8', di: 'Negras: la dama come el caballo de e8.' },
        { san: 'Qg5 Ra7', reto: true, di: '¡Jugada clave! La dama va a g5. La idea es seguir así: el peón avanza a f4. Negras: la torre va a la casilla a7.' },
        { san: 'Rd8 Qe6', reto: true, di: '¡Jugada clave! La torre va a d8 y ataca a la vez a la dama y al alfil. La idea es seguir así: el peón avanza a f4. Negras: la dama se aparta del ataque, va a e6 y defiende al peón de g6.' },
        { san: 'f4 Ba6', di: 'Blancas: el peón avanza a f4. Negras: el alfil sale a la casilla a6: una pieza más en juego.' },
        { san: 'f5 Qe7', di: 'Blancas: el peón avanza a f5 y ataca a la dama de e6. Negras: la dama se aparta del ataque, va a e7 y ataca a la vez a la dama y a la torre.', hacer: [{ flecha: ['e7', 'g5'] }, { flecha: ['e7', 'd8'] }] },
        { san: 'Qd2 Qe5', reto: true, di: '¡Jugada clave! La dama se aparta del ataque, va a d2 y defiende a la torre de d8. Al final sales ganando material. Negras: la dama va a e5.' },
        { san: 'Qf2 Qe7', di: 'Blancas: la dama va a f2 y ataca a la torre de a7. Negras: la dama va a e7 y ataca a la torre de d8.', hacer: [{ flecha: ['e7', 'd8'] }] },
        { san: 'Qd4 Ng8', di: 'Blancas: la dama va a d4, amenaza dar mate y defiende al peón de e4. Negras: el caballo va a g8.' },
        { san: 'e5 Nd5', di: 'e5 marca que el final está cerca: el peón avanza, abre líneas y las negras ya no alcanzan a defender todo.', hacer: [{ flecha: ['d5', 'c3'] }] },
        { san: '', resumen: true, di: 'En resumen: La torre entra en d8 y los peones f y e avanzan. Las negras están atadas.' },
        { san: 'fxg6+ fxg6', di: 'Blancas: el peón come el peón de g6 y da jaque. Negras: el peón recupera en g6.' },
        { san: 'Rxc6 Qxd8', di: 'Blancas: la torre come el peón de c6. Negras: la dama come la torre de d8.' },
        { san: 'Qxa7+ Nde7', di: 'Blancas: la dama come la torre de a7, da jaque y ataca al alfil. Negras: el caballo va a e7 y ataca a la torre de c6.', hacer: [{ flecha: ['e7', 'c6'] }] },
        { san: 'Rxa6 Qd1+', di: 'Blancas: la torre come el alfil de a6. Negras: la dama va a d1, da jaque y ataca al alfil.', hacer: [{ flecha: ['d1', 'b1'] }] },
        { san: 'Qg1 Qd2', di: 'Blancas: la dama va a g1 y ataca a la dama de d1. Negras: la dama se aparta del ataque, va a d2 y ataca al peón de b2.', hacer: [{ flecha: ['d2', 'b2'] }] },
        { san: 'Qf1', di: 'Aquí las negras abandonaron. Fue una de las victorias más famosas de Kasparov en su duelo con Karpov.' },
        { san: '', resumen: true, di: 'En resumen: Se rompen los peones negros y la dama y la torre comen lo que queda. Las blancas ganan.' },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la Ruy López cerrada! Centro firme, caballos viajeros y mucha paciencia.' },
  ],
};
