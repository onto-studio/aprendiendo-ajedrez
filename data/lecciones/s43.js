// Superaventura: casillas clave con el rey delante; cuándo son tablas.
// Línea real: Bacrot – Rytshagov, mundial FIDE, Nueva Delhi, 2000 (jugadas de los PGN de Eric).
// Ejercicios comprobados con python-chess y Stockfish 17 (profundidad 15). Textos de Capi originales (CC BY 4.0).
// Stockfish (blancas; + favorece a las blancas), profundidad hasta 22, tras cada jugada pedida:
//   e2 Kd3: +7.1; e3 Kf5: +61.6; e4 Ke6: +48.8; e5 Kf4: +70.2; línea: empieza +29.2, termina +77.9;
//   práctica (gana): posición +76.1.

export default {
  id: 's43',
  numero: 9,
  titulo: 'Rey y peón contra rey',
  diapositivas: [
    { tipo: 'portada', titulo: 'Rey y peón', texto: 'El secreto: tu rey va delante y el peón espera detrás.', estado: 'contento' },
    {
      tipo: 'explicacion',
      fen: '8/4k3/8/8/4K3/8/4P3/8 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Estas tres casillas son las casillas clave.', hacer: [{ marcar: ['d4', 'e4', 'f4'], tipo: 'sol' }] },
        { di: 'Si tu rey llega a una, el peón podrá avanzar con ayuda.', hacer: [{ flecha: ['e4', 'e5'] }] },
        { di: 'El peón no se apura: primero camina el rey.', hacer: [{ limpiar: true }, { marcar: 'e2', tipo: 'pista' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's43-e1',
        tipo: 'toca',
        modo: 'ajedrez',
        fen: '4k3/8/8/8/4P3/8/4K3/8 w - - 0 1',
        objetivo: 'toca',
        acepta: { lista: ['d6', 'e6', 'f6'] },
        solucion: ['d6'],
        enunciado: 'Toca una casilla clave del peón de e4.',
        explicacion: 'Son d6, e6 y f6: dos filas delante del peón.',
        pistas: { 'toca-otra': 'Sube dos casillas desde el peón.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's43-e2',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '8/8/8/3k4/8/4K3/3P4/8 w - - 0 1',
        objetivo: 'llega',
        solucion: ['e3d3'],
        enunciado: 'Toma la oposición: pon tu rey frente al negro.',
        explicacion: 'Ahora el rey negro tiene que dejarte pasar.',
        pieza: 'e3',
        destino: 'd3',
        pistas: {
          'no-cumple-objetivo': 'Los reyes deben quedar en la misma columna.',
          'pieza-no-corresponde': 'Los reyes deben quedar en la misma columna.',
        },
      },
    },
    {
      tipo: 'explicacion',
      fen: '8/4k3/4P3/4K3/8/8/8/8 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Error típico: empujar el peón demasiado pronto.', hacer: [{ marcar: 'e6', tipo: 'pista' }] },
        { di: 'El rey negro se pone delante y no sale.', hacer: [{ limpiar: true }, { mover: ['e7', 'e8'] }, { mover: ['e5', 'd6'] }] },
        {
          di: 'Sube a d8 o e8 según haga falta: termina en ahogado.',
          hacer: [
            { mover: ['e8', 'd8'] },
            { mover: ['e6', 'e7'] },
            { mover: ['d8', 'e8'] },
            { mover: ['d6', 'e6'] },
            { marcar: 'e8', tipo: 'objetivo' },
          ],
        },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'El rey delante',
      ejercicios: [
        {
          id: 's43-e3',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '8/5k2/8/8/6K1/4P3/8/8 w - - 0 1',
          objetivo: 'llega',
          solucion: ['g4f5'], sinEstrella: true,
          enunciado: 'Gana: avanza con el rey antes que con el peón.',
          explicacion: 'El rey gana terreno y el peón lo sigue.',
          pieza: 'g4',
          destino: 'f5',
          pistas: {
            'no-cumple-objetivo': 'Busca ponerte delante del peón, mirando al rey rival.',
            'pieza-no-corresponde': 'Busca ponerte delante del peón, mirando al rey rival.',
          },
        },
        {
          id: 's43-e4',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '4k3/8/8/5K2/3P4/8/8/8 w - - 0 1',
          objetivo: 'llega',
          solucion: ['f5e6'], sinEstrella: true,
          enunciado: 'Llega a una casilla clave.',
          explicacion: 'Desde e6 el peón podrá coronar.',
          pieza: 'f5',
          destino: 'e6',
          pistas: { 'no-cumple-objetivo': 'Sube con tu rey, no con el peón.', 'pieza-no-corresponde': 'Sube con tu rey, no con el peón.' },
        },
        {
          id: 's43-e5',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '8/8/5k2/8/8/6K1/3P4/8 w - - 0 1',
          objetivo: 'llega',
          solucion: ['g3f4'], sinEstrella: true,
          enunciado: 'Corre con tu rey antes de que llegue el rival.',
          explicacion: 'El rey blanco gana la delantera.',
          pieza: 'g3',
          destino: 'f4',
          pistas: {
            'no-cumple-objetivo': 'Da un paso hacia arriba y hacia el peón.',
            'pieza-no-corresponde': 'Da un paso hacia arriba y hacia el peón.',
          },
        },
        {
          id: 's43-e6',
          tipo: 'toca',
          modo: 'ajedrez',
          fen: '8/8/8/3k4/8/3P4/3K4/8 w - - 0 1',
          objetivo: 'toca',
          acepta: { lista: ['d5'] },
          solucion: ['d5'],
          enunciado: 'Toca el rey que está ganando la pelea por la casilla d4.',
          explicacion: 'El rey negro cierra el paso: con juego exacto son tablas.',
          pistas: { 'toca-otra': 'El rey que estorba es el que manda.' },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 's43-linea',
      titulo: 'Primero el rey',
      cabecera: 'Bacrot – Rytshagov · mundial FIDE, Nueva Delhi, 2000',
      fen: '8/4k3/8/8/8/5K2/5P2/8 w - - 0 69',
      lado: 'w',
      intro: 'Partida real del mundial del año 2000. Bacrot gana con rey y peón. Fíjate: el peón casi no se mueve.',
      pasos: [
        { san: 'Kf4 Kf6', di: 'El rey blanco sale delante del peón. El negro se pone enfrente.' },
        {
          san: 'f3 Ke6',
          di: 'Ahora sí mueve el peón, una sola casilla: es una jugada de espera y le pasa el turno.',
          hacer: [{ marcar: 'f3', tipo: 'sol' }],
        },
        { san: 'Kg5 Kf7', di: 'El rey blanco avanza por el lado.' },
        { san: 'Kf5 Ke7', di: 'Y toma el frente otra vez. El rey negro tiene que ceder.' },
      ],
    },
    {
      tipo: 'partida',
      id: 's43-partida',
      texto: 'Ahora tú: gana con rey y peón. ¡El rey va delante!',
      niveles: ['dificil'],
      fen: '4k3/8/8/4K3/8/4P3/8/8 w - - 0 1',
      meta: 'gana',
    },
    { tipo: 'premio', texto: '¡Ya sabes ganar con rey y peón!' },
  ],
};
