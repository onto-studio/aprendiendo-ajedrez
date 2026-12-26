// Superaventura: pasar el turno para que tenga que mover el rival.
// Línea real: Morphy – Löwenthal, match de Londres, 1858 (jugadas de los PGN de Eric).
// Ejercicios comprobados con python-chess y Stockfish 17 (profundidad 15). Textos de Capi originales (CC BY 4.0).
// Stockfish (blancas; + favorece a las blancas), profundidad hasta 22, tras cada jugada pedida:
//   e1 Rh7: mate blanco en 2; e2 h4: +7.6; e3 h4: +69.5; e4 Ke4: +12.0; e5 Rd8#: mate;
//   línea: empieza +0.0, termina -6.5.

export default {
  id: 's45',
  numero: 11,
  titulo: 'Zugzwang y triangulación',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Zugzwang',
      texto: 'A veces, tener que mover es un problema. ¡Haz que le toque al rival!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: '1k6/8/2K5/8/8/8/8/7R w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Zugzwang: te toca mover y cualquier jugada te perjudica.', hacer: [{ marcar: 'b8', tipo: 'pista' }] },
        { di: 'Aquí las blancas pueden mover la torre y no cambia nada.', hacer: [{ mover: ['h1', 'h7'] }] },
        {
          di: 'Al rey negro le toca y tiene que salir de su buen sitio.',
          hacer: [{ mover: ['b8', 'a8'] }, { mover: ['h7', 'h8'] }, { marcar: 'a8', tipo: 'objetivo' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's45-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '1k6/8/2K5/8/8/8/8/7R w - - 0 1',
        objetivo: 'llega',
        solucion: ['h1h7'],
        enunciado: 'Pasa el turno: mueve la torre sin cambiar nada. Ve a h7.',
        explicacion: 'Ahora el rey negro está obligado a moverse.',
        pieza: 'h1',
        destino: 'h7',
        pistas: {
          'no-cumple-objetivo': 'La torre sube por la columna h hasta h7.',
          'pieza-no-corresponde': 'La torre sube por la columna h hasta h7.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's45-e2',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '8/8/p2p4/3Pk3/2K5/7P/8/8 w - - 0 1',
        objetivo: 'llega',
        solucion: ['h3h4'],
        enunciado: 'Tienes un peón de reserva. Úsalo para pasar el turno.',
        explicacion: 'El rey negro tiene que apartarse y el tuyo entra.',
        pieza: 'h3',
        destino: 'h4',
        pistas: { 'no-cumple-objetivo': 'Mueve el peón que no estorba a nadie.', 'pieza-no-corresponde': 'Mueve el peón que no estorba a nadie.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: '8/3k4/8/3K4/8/8/8/8 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Triangular: el rey da tres pasos para volver al mismo sitio.', hacer: [{ marcar: ['d5', 'c4', 'd4'], tipo: 'zona' }] },
        {
          di: 'Primer paso y segundo paso.',
          hacer: [{ mover: ['d5', 'c4'] }, { mover: ['d7', 'c7'] }, { mover: ['c4', 'd4'] }, { mover: ['c7', 'd7'] }],
        },
        { di: 'Al volver a d5, la posición es igual pero mueve el rival.', hacer: [{ mover: ['d4', 'd5'] }, { marcar: 'd5', tipo: 'sol' }] },
        { di: 'El rey negro no puede triangular si le faltan casillas.', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'Que mueva él',
      ejercicios: [
        {
          id: 's45-e3',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '8/p1k5/3pK3/3P4/8/7P/8/8 w - - 0 1',
          objetivo: 'llega',
          solucion: ['h3h4'], sinEstrella: true,
          enunciado: 'Espera con un peón y deja que el rey negro se mueva.',
          explicacion: 'El rey negro pierde la defensa de su peón.',
          pieza: 'h3',
          destino: 'h4',
          pistas: { 'no-cumple-objetivo': 'Un paso tranquilo del peón h.', 'pieza-no-corresponde': 'Un paso tranquilo del peón h.' },
        },
        {
          id: 's45-e4',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '8/8/k2p4/3P3p/3K4/8/7P/8 w - - 0 1',
          objetivo: 'llega',
          solucion: ['d4e4'], sinEstrella: true,
          enunciado: 'No avances aún: da un paso al lado con el rey.',
          explicacion: 'El rey rodea y el negro tiene que ceder.',
          pieza: 'd4',
          destino: 'e4',
          pistas: { 'no-cumple-objetivo': 'Ve hacia el peón de h.', 'pieza-no-corresponde': 'Ve hacia el peón de h.' },
        },
        {
          id: 's45-e5',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '5k2/3R4/5K2/8/8/8/8/8 w - - 0 1',
          objetivo: 'mate1',
          solucion: ['d7d8'],
          enunciado: 'Repaso: los reyes están frente a frente. Da mate.',
          explicacion: 'La oposición y la torre hacen el mate.',
          pistas: { 'no-cumple-objetivo': 'La torre sube a la última fila.' },
        },
        {
          id: 's45-e6',
          tipo: 'toca',
          modo: 'ajedrez',
          fen: '2k5/8/2K5/2P5/8/8/8/8 w - - 0 1',
          objetivo: 'toca',
          acepta: { lista: ['c8'] },
          solucion: ['c8'],
          enunciado: 'Toca el rey que preferiría no tener que mover.',
          explicacion: 'Si le toca, se tiene que apartar.',
          pistas: { 'toca-otra': 'Es el que está defendiendo.' },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 's45-linea',
      titulo: 'Löwenthal y su rey paciente',
      cabecera: 'Morphy – Löwenthal · match de Londres, 1858',
      fen: '8/8/p5k1/2p1p3/p3P1K1/1P1P4/8/8 w - - 0 46',
      lado: 'b',
      intro: 'Partida real de 1858. Tú llevas las negras. El rey negro va y viene hasta que encuentra la entrada.',
      pasos: [
        { san: 'bxa4 a5', di: 'Las negras no recuperan el peón: avanzan a5 y dejan las columnas cerradas.' },
        { san: 'Kf3 Kf6 Kf2 Kf7', di: 'El rey negro empieza a dar vueltas sin apuro.' },
        { san: 'Kg3 Kg7 Kf2 Kf6', di: 'Cada vuelta obliga al rey blanco a decidir dónde ponerse.' },
        {
          san: 'Kg1 Kg5 Kg2 Kf4',
          di: 'El rey blanco se equivoca de casilla y el negro entra por f4.',
          hacer: [{ marcar: 'f4', tipo: 'sol' }],
        },
        { san: 'Kf2 c4', di: 'Ahora el peón c abre la puerta.', hacer: [{ flecha: ['c5', 'c4'] }] },
        { san: 'dxc4 Kxe4', di: 'El rey negro come el peón de e4 y Löwenthal ganó el final.', hacer: [{ marcar: 'e4', tipo: 'objetivo' }] },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes pasar el turno al rival!' },
  ],
};
