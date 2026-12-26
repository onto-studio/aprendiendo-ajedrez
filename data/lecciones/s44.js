// Superaventura: tablas con peón de columna a o h, también con el alfil que no controla la esquina.
// Línea real: Carlsen – Giri, Wijk aan Zee, 2012 (jugadas de los PGN de Eric).
// Ejercicios comprobados con python-chess y Stockfish 17 (profundidad 15). Textos de Capi originales (CC BY 4.0).
// Stockfish (blancas; + favorece a las blancas), profundidad hasta 22, tras cada jugada pedida:
//   e2 Ke3: +0.0; e4 h6: mate blanco en 10; e5 Kd3: +0.0; e6 Qxd7+: mate blanco en 17;
//   línea: empieza +0.0, termina tablas.

export default {
  id: 's44',
  numero: 10,
  titulo: 'El peón de torre',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'El peón de torre',
      texto: 'Los peones de la orilla son raros: muchas veces son tablas.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: '7k/8/7P/7K/8/8/8/8 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'El rey negro está en el rincón donde el peón quiere coronar.', hacer: [{ marcar: 'h8', tipo: 'sol' }] },
        {
          di: 'El peón avanza, pero el rey blanco no tiene lado por donde pasar.',
          hacer: [{ mover: ['h6', 'h7'] }, { marcar: ['g5', 'g6'], tipo: 'pista' }],
        },
        {
          di: 'Si sigues cuidando el peón, el rey negro queda ahogado.',
          hacer: [{ limpiar: true }, { mover: ['h5', 'h6'] }, { marcar: 'h8', tipo: 'objetivo' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's44-e1',
        tipo: 'toca',
        modo: 'ajedrez',
        fen: '8/8/4k3/8/7P/3BK3/8/8 w - - 0 1',
        objetivo: 'toca',
        acepta: { lista: ['h8'] },
        solucion: ['h8'],
        enunciado: 'Toca la casilla donde corona el peón de h.',
        explicacion: 'Es h8, una casilla oscura.',
        pistas: { 'toca-otra': 'Sigue la columna h hasta arriba.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's44-e2',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '8/8/8/6k1/3K3p/8/8/8 w - - 0 1',
        objetivo: 'llega',
        solucion: ['d4e3'],
        enunciado: 'Defiende: corre con tu rey hacia el rincón.',
        explicacion: 'Desde e3 llegas al rincón y son tablas.',
        pieza: 'd4',
        destino: 'e3',
        pistas: { 'no-cumple-objetivo': 'El refugio está en la casilla h1.', 'pieza-no-corresponde': 'El refugio está en la casilla h1.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: '7k/8/8/6KP/8/3B4/8/8 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Con un alfil más parece fácil, pero mira la casilla h8.', hacer: [{ marcar: 'h8', tipo: 'sol' }] },
        { di: 'El alfil va por casillas claras y h8 es oscura.', hacer: [{ flecha: ['d3', 'h7'] }] },
        { di: 'Nunca podrá echar al rey del rincón: son tablas.', hacer: [{ limpiar: true }, { marcar: 'h8', tipo: 'x' }] },
      ],
    },
    {
      tipo: 'desafio',
      titulo: '¿Ganas o tablas?',
      ejercicios: [
        {
          id: 's44-e3',
          tipo: 'toca',
          modo: 'ajedrez',
          fen: '5k2/8/8/6KP/2B5/8/8/8 w - - 0 1',
          objetivo: 'toca',
          acepta: { lista: ['h8'] },
          solucion: ['h8'],
          enunciado: 'Toca el rincón seguro del rey negro.',
          explicacion: 'Allí el alfil de casillas claras no lo puede sacar.',
          pistas: { 'toca-otra': 'Es la casilla de coronar.' },
        },
        {
          id: 's44-e4',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '6k1/8/6K1/7P/3B4/8/8/8 w - - 0 1',
          objetivo: 'llega',
          solucion: ['h5h6'],
          enunciado: 'Este alfil sí controla h8. Avanza tu peón.',
          explicacion: 'El rincón ya no sirve de refugio.',
          pieza: 'h5',
          destino: 'h6',
          pistas: { 'no-cumple-objetivo': 'El alfil cuida h8: empuja el peón.', 'pieza-no-corresponde': 'El alfil cuida h8: empuja el peón.' },
        },
        {
          id: 's44-e5',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '8/8/8/2k5/p3K3/8/8/8 w - - 0 1',
          objetivo: 'llega',
          solucion: ['e4d3'], sinEstrella: true,
          enunciado: 'Defiende el rincón a1.',
          explicacion: 'El rey blanco llega a tiempo: tablas.',
          pieza: 'e4',
          destino: 'd3',
          pistas: { 'no-cumple-objetivo': 'Corre hacia a1.', 'pieza-no-corresponde': 'Corre hacia a1.' },
        },
        {
          id: 's44-e6',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '2k5/3r4/8/6K1/8/8/7P/3Q4 w - - 0 1',
          objetivo: 'captura',
          solucion: ['d1d7'],
          enunciado: 'Repaso: antes de empujar peones, mira qué puedes comer.',
          explicacion: 'La torre no tenía defensa suficiente.',
          destino: 'd7',
          pistas: { 'no-cumple-objetivo': 'Tu dama ve toda la columna d.' },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 's44-linea',
      titulo: 'Carlsen no puede ganar',
      cabecera: 'Carlsen – Giri · Wijk aan Zee, 2012',
      fen: '8/8/8/5k1P/8/4K3/8/8 w - - 0 62',
      lado: 'b',
      intro: 'Partida real de 2012. Las blancas tienen un peón en h5, pero el rey negro está cerca. Tú llevas las negras.',
      pasos: [
        { san: 'h6 Kg6', di: 'El peón corre y el rey negro lo sigue hacia el rincón.', hacer: [{ marcar: 'h8', tipo: 'sol' }] },
        { san: 'h7 Kg7', di: 'El peón llega a la séptima y el rey lo frena.' },
        { san: 'Ke2 Kxh7', di: 'El rey negro se come el peón. Ya no se puede ganar: tablas.', hacer: [{ marcar: 'h7', tipo: 'objetivo' }] },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes cuándo el peón de torre son tablas!' },
  ],
};
