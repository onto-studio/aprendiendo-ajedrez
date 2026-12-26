// Superaventura: Cambiar al defensor.
// Idea: cambiar la pieza que sostiene la defensa rival (una casilla débil o el enroque) y aprovechar lo que queda sin cuidar.
// Ejemplo real: Kasparov – Jurtaev, URSS, 1977 (blancas ganan). Fuente de las jugadas: PGN de Eric,
// "Mastering the Opening [Everyman 2003] - Jacobs Byron.pgn" (cabecera: Event "USSR", Date 1977.??.??, 1-0, 30 jugadas).
// Se muestra el fragmento de las jugadas 23 a 30 (parte de la posición tras 22...hxg6). El PGN termina en 30.Qxg5; no se afirma cómo acabó.
// Comprobado con Stockfish (prof. 15): 26.Nh5 es la mejor jugada blanca; tras 27.Nxf6+ Rxf6 28.Qxg4 la ventaja blanca es de unos 10 peones.
// Los ejercicios 1 a 3 usan una posición sencilla inventada (hueco en d5); Stockfish 17 (prof. 22) confirma Bxf6 y Nd5.
// Los del desafío son posiciones reales de la partida (juegan blancas, sin voltear).
// Las explicaciones de Capi son originales (CC BY 4.0).

const CUIDA = '6k1/pp3ppp/3p1n2/4p1B1/4P3/2N5/PPP2PPP/6K1 w - - 0 1';
const DESPUES = '6k1/pp3p1p/3p1p2/4p3/4P3/2N5/PPP2PPP/6K1 w - - 0 2';

export default {
  id: 's25',
  numero: 35,
  titulo: 'Cambiar al defensor',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Cambiar al defensor',
      texto: 'Busca la pieza que sostiene la defensa rival y cámbiala. Lo que cuidaba se queda solo.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: CUIDA,
      modo: 'suelta',
      pasos: [
        { di: 'La casilla d5 es como un hueco en la muralla negra: ningún peón la puede cuidar.', hacer: [{ marcar: ['d5'], tipo: 'sol' }] },
        { di: 'Solo la cuida el caballo de f6. Él sostiene la defensa.', hacer: [{ flecha: ['f6', 'd5'] }] },
        { di: 'Mi alfil cambia a ese guardián.', hacer: [{ limpiar: true }, { mover: ['g5', 'f6'] }, { mover: ['g7', 'f6'] }] },
        { di: 'Ahora mi caballo se instala en d5 y nadie lo puede echar.', hacer: [{ mover: ['c3', 'd5'] }, { marcar: ['d5'], tipo: 'objetivo' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's25-e1', tipo: 'toca', modo: 'ajedrez', fen: CUIDA,
        objetivo: 'toca', acepta: { lista: ['f6', 'g8', 'd6', 'e5'] }, solucion: ['f6'],
        enunciado: 'Toca la pieza negra que cuida la casilla d5.',
        explicacion: 'El caballo de f6 es el único guardián de d5.',
        pistas: { 'toca-otra': 'Busca una pieza negra que pueda saltar a d5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's25-e2', tipo: 'mueve', modo: 'ajedrez', fen: CUIDA,
        objetivo: 'llega', pieza: 'g5', destino: 'f6', solucion: ['g5f6'],
        enunciado: 'Cambia al guardián: come el caballo de f6 con tu alfil.',
        explicacion: 'Sin ese caballo, d5 se queda sin defensa.',
        pistas: {
          'pieza-no-corresponde': 'Usa el alfil de g5. Va en diagonal.',
          'no-cumple-objetivo': 'El guardián está en f6. Tu alfil puede llegar ahí.',
        },
      },
    },
    {
      tipo: 'explicacion',
      fen: DESPUES,
      modo: 'suelta',
      pasos: [
        { di: 'Error típico: cambiar piezas porque sí. Primero pregunta: ¿qué defiende esa pieza?', hacer: [] },
        { di: 'Aquí valió la pena: el hueco quedó libre para tu caballo.', hacer: [{ marcar: ['d5'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's25-e3', tipo: 'mueve', modo: 'ajedrez', fen: DESPUES,
        objetivo: 'llega', pieza: 'c3', destino: 'd5', solucion: ['c3d5'],
        enunciado: 'El guardián ya no está. Instala tu caballo en el hueco.',
        explicacion: 'En d5 el caballo ataca el peón de f6 y nadie lo puede echar.',
        pistas: {
          'pieza-no-corresponde': 'Ahora le toca al caballo de c3.',
          'no-cumple-objetivo': 'Busca la casilla que cuidaba el caballo negro.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'La partida de Kasparov',
      ejercicios: [
        {
          id: 's25-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: '1qb2rk1/r5b1/p2p1nB1/2pp2B1/p7/6N1/1P2Q1PP/4RR1K w - - 0 26',
          objetivo: 'llega', pieza: 'g3', destino: 'h5', solucion: ['g3h5'],
          enunciado: 'Ataca al caballo de f6, que protege a su rey. Usa tu caballo.',
          explicacion: 'Desde h5 el caballo apunta a f6, el gran defensor negro.',
          pistas: {
            'pieza-no-corresponde': 'Usa el caballo de g3. Salta en L.',
            'no-cumple-objetivo': 'Busca una casilla desde donde el caballo mire a f6.',
          },
        },
        {
          id: 's25-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: '1q3rk1/r5b1/p2p1nB1/2pp2BN/p5b1/8/1P2Q1PP/4RR1K w - - 2 27',
          objetivo: 'llega', pieza: 'h5', destino: 'f6', solucion: ['h5f6'], sinEstrella: true,
          enunciado: 'Cambia la pieza que sostiene la defensa negra, aunque sea dando jaque.',
          explicacion: 'Nxf6+ da jaque y deja sin protección al alfil de g4.',
          pistas: {
            'pieza-no-corresponde': 'El caballo de h5 es el que puede comer en f6.',
            'no-cumple-objetivo': 'Come al caballo que protege a g4. Además da jaque.',
          },
        },
        {
          id: 's25-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: '1q4k1/r5b1/p2p1rB1/2pp2B1/p5b1/8/1P2Q1PP/4RR1K w - - 0 28',
          objetivo: 'llega', pieza: 'e2', destino: 'g4', solucion: ['e2g4'], sinEstrella: true,
          enunciado: 'El guardián ya no está. Cobra la pieza que quedó sola.',
          explicacion: 'El alfil estaba sin protección: Qxg4 gana una pieza.',
          pistas: {
            'pieza-no-corresponde': 'Tu dama de e2 mira esa diagonal.',
            'no-cumple-objetivo': 'Busca el alfil negro que quedó solo.',
          },
        },
      ],
    },
    // Línea: Kasparov – Jurtaev, URSS, 1977. Jugadas 23 a 30. FEN = posición tras 22...hxg6 (blancas juegan).
    {
      tipo: 'linea',
      id: 's25-linea',
      titulo: 'Cambiar al defensor en acción',
      cabecera: 'Kasparov – Jurtaev · URSS, 1977',
      fen: '1qb1nrk1/r5b1/pn1pp1p1/2pP4/p7/2NBB1N1/1P2Q1PP/4RR1K w - - 0 23',
      lado: 'w',
      intro: 'Una partida de 1977 en la URSS: Kasparov jugó con blancas contra Jurtaev y ganó. Vemos las jugadas 23 a 30. Fíjate cómo las blancas quitan al caballo que protegía al alfil y al rey negro.',
      pasos: [
        {
          san: 'Bxg6 Nf6',
          di: 'El alfil blanco come en g6 y mira al caballo de e8. El caballo huye a f6, donde protege a su rey.',
          hacer: [{ flecha: ['g6', 'e8'] }],
        },
        {
          san: 'Bg5 Nbxd5',
          di: 'El otro alfil sale a g5 y ataca al caballo de f6. Las negras comen el peón de d5 con su otro caballo.',
          hacer: [{ flecha: ['g5', 'f6'] }],
        },
        {
          san: 'Nxd5 exd5',
          di: 'Se cambian los caballos en d5. Mira que el caballo de f6 sigue ahí: es el gran defensor del rey negro.',
          hacer: [{ marcar: ['f6'], tipo: 'zona' }],
        },
        {
          san: 'Nh5 Bg4',
          di: 'Mi caballo salta a h5 y también ataca a f6. Las negras sacan el alfil a g4 y atacan mi dama. Ese alfil lo protege el caballo de f6.',
          hacer: [{ flecha: ['h5', 'f6'] }, { flecha: ['f6', 'g4'] }],
        },
        {
          san: 'Nxf6+ Rxf6',
          di: '¡Quito al defensor! El caballo come en f6 con jaque y la torre negra tiene que recapturar. El alfil de g4 se queda solo.',
          hacer: [{ marcar: ['g4'], tipo: 'x' }],
        },
        {
          san: 'Qxg4 Rxg6',
          di: 'Mi dama come el alfil sin que nadie lo proteja. Las negras se llevan el alfil de g6 con la torre.',
          hacer: [{ flecha: ['e2', 'g4'] }],
        },
        {
          san: 'Qh5 Rxg5',
          di: 'La dama ataca la torre de g6, pero las negras comen el alfil de g5.',
          hacer: [{ flecha: ['h5', 'g6'] }],
        },
        {
          san: 'Qxg5',
          di: 'La dama recupera en g5. Según el motor de análisis, las blancas quedan ganando con mucha ventaja. Quitar al defensor funcionó.',
          hacer: [{ marcar: ['g5'], tipo: 'sol' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes cambiar al defensor! Antes de cambiar, mira qué está cuidando.' },
  ],
};
