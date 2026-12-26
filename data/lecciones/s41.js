// Superaventura: el mate con torre y rey: la caja y la jugada de espera.
// Línea real: Henrichsen – Pedersen, Copenhague, 1993 (jugadas de los PGN de Eric).
// Ejercicios comprobados con python-chess y Stockfish 17 (profundidad 15). Textos de Capi originales (CC BY 4.0).
// Stockfish (blancas; + favorece a las blancas), profundidad hasta 22, tras cada jugada pedida:
//   e1 Ra5: mate blanco en 14; e2 Ra6+: mate blanco en 10; e3 Re2: mate blanco en 1; e4 Re8#: mate;
//   e5 Rf2: mate blanco en 1; e6 Rf8#: mate; e7 Rxd5: mate blanco en 12;
//   línea: empieza +91.7, termina mate blanco en 15; práctica (gana): posición +91.7.

export default {
  id: 's41',
  numero: 6,
  titulo: 'Torre y rey contra rey',
  diapositivas: [
    { tipo: 'portada', titulo: 'Torre y rey', texto: 'Encierra al rey en una caja y hazla cada vez más chica.', estado: 'contento' },
    {
      tipo: 'explicacion',
      fen: '8/8/4k3/8/8/4K3/8/R7 w - - 0 1',
      modo: 'suelta',
      pasos: [
        {
          di: 'La torre pone una pared: el rey negro no la puede cruzar.',
          hacer: [{ mover: ['a1', 'a5'] }, { marcar: 'fila:5', tipo: 'zona' }],
        },
        { di: 'Su caja son las filas de arriba. Tu rey se acerca.', hacer: [{ limpiar: true }, { mover: ['e3', 'd4'] }] },
        {
          di: 'Con los reyes frente a frente, la torre da jaque y la caja se achica.',
          hacer: [{ limpiar: true }, { flecha: ['a5', 'a6'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's41-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '8/8/4k3/8/8/4K3/8/R7 w - - 0 1',
        objetivo: 'llega',
        solucion: ['a1a5'],
        enunciado: 'Haz la caja: pon la torre en la fila 5, lejos del rey.',
        explicacion: 'El rey negro ya no puede bajar.',
        pieza: 'a1',
        destino: 'a5',
        pistas: { 'no-cumple-objetivo': 'Sube la torre hasta la fila 5.', 'pieza-no-corresponde': 'Sube la torre hasta la fila 5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's41-e2',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '8/8/2k5/R7/2K5/8/8/8 w - - 0 1',
        objetivo: 'llega',
        solucion: ['a5a6'],
        enunciado: 'Reyes frente a frente: da jaque y achica la caja.',
        explicacion: 'El rey tiene que retroceder una fila.',
        pieza: 'a5',
        destino: 'a6',
        pistas: {
          'no-cumple-objetivo': 'El jaque de la torre va por la fila del rey.',
          'pieza-no-corresponde': 'El jaque de la torre va por la fila del rey.',
        },
      },
    },
    {
      tipo: 'explicacion',
      fen: '5k2/R7/6K1/8/8/8/8/8 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'A veces no conviene dar jaque: hay que esperar.', hacer: [{ marcar: 'f8', tipo: 'pista' }] },
        { di: 'La torre se mueve por su pared y le pasa el turno al rey.', hacer: [{ mover: ['a7', 'b7'] }] },
        {
          di: 'El rey negro queda obligado a meterse en el rincón.',
          hacer: [{ mover: ['f8', 'g8'] }, { mover: ['b7', 'b8'] }, { marcar: 'g8', tipo: 'objetivo' }],
        },
        { di: 'Error típico: acercar la torre al rey y perderla. ¡Lejos!', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'La jugada de espera',
      ejercicios: [
        {
          id: 's41-e3',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '3k4/8/2K5/8/8/8/7R/8 w - - 0 1',
          objetivo: 'llega',
          solucion: ['h2e2'],
          enunciado: 'Jugada de espera: cierra la columna e y deja que el rey se arrincone.',
          explicacion: 'El rey solo puede ir a c8 y allí llega el mate.',
          pieza: 'h2',
          destino: 'e2',
          pistas: {
            'no-cumple-objetivo': 'Mueve la torre a la columna que está junto al rey.',
            'pieza-no-corresponde': 'Mueve la torre a la columna que está junto al rey.',
          },
        },
        {
          id: 's41-e4',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '2k5/8/2K5/8/8/8/4R3/8 w - - 0 1',
          objetivo: 'mate1',
          solucion: ['e2e8'],
          enunciado: 'Ahora los reyes están frente a frente. ¡Da mate!',
          explicacion: 'Tu rey cierra la fila 7 y la torre da mate.',
          pistas: { 'no-cumple-objetivo': 'Sube la torre a la última fila.' },
        },
        {
          id: 's41-e5',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '6k1/8/7K/8/8/8/R7/8 w - - 0 1',
          objetivo: 'llega',
          solucion: ['a2f2'],
          enunciado: 'Espera con la torre: quítale la columna f.',
          explicacion: 'Solo le queda h8, y después viene el mate.',
          pieza: 'a2',
          destino: 'f2',
          pistas: {
            'no-cumple-objetivo': 'Lleva la torre a la columna del lado del rey.',
            'pieza-no-corresponde': 'Lleva la torre a la columna del lado del rey.',
          },
        },
        {
          id: 's41-e6',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '7k/8/7K/8/8/8/5R2/8 w - - 0 1',
          objetivo: 'mate1',
          solucion: ['f2f8'],
          enunciado: 'Último paso: jaque mate.',
          explicacion: 'La torre en f8 y tu rey cerrando g7 y h7.',
          pistas: { 'no-cumple-objetivo': 'Sube por la columna f.' },
        },
        {
          id: 's41-e7',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '2k5/8/8/3r4/8/8/6P1/3R2K1 w - - 0 1',
          objetivo: 'captura',
          solucion: ['d1d5'],
          enunciado: 'Repaso: antes de encerrar, mira si hay algo sin defensa.',
          explicacion: 'La torre negra estaba sola.',
          destino: 'd5',
          pistas: { 'no-cumple-objetivo': 'Tu torre ve toda la columna d.' },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 's41-linea',
      titulo: 'La caja se achica',
      cabecera: 'Henrichsen – Pedersen · Copenhague, 1993',
      fen: '4K3/5R2/8/4k3/8/8/8/8 b - - 0 77',
      lado: 'w',
      intro: 'Una partida real de 1993. Las blancas tienen rey y torre. Mira cómo el rey se acerca y la torre espera lejos.',
      pasos: [
        {
          san: 'Ke6 Rf1',
          di: 'El rey negro ataca la torre y ella se va lejos por su columna. La columna f sigue siendo una pared.',
          hacer: [{ marcar: 'f6', tipo: 'x' }],
        },
        { san: 'Ke5 Ke7', di: 'El rey blanco da un paso y se acerca: la torre sola no puede dar mate.' },
        { san: 'Kd5 Kf6', di: 'El rey negro se va a un lado y el blanco lo sigue de cerca.' },
        { san: 'Kd4 Kf5', di: 'La caja es cada vez más chica: el rey negro ya no puede cruzar la columna f.' },
      ],
    },
    {
      tipo: 'partida',
      id: 's41-partida',
      texto: 'Ahora tú: da mate con rey y torre. Primero la caja.',
      niveles: ['dificil'],
      fen: '8/8/8/3k4/8/8/8/R3K3 w - - 0 1',
      meta: 'gana',
    },
    { tipo: 'premio', texto: '¡Ya sabes dar mate con la torre!' },
  ],
};
