// Superaventura: buscar las jugadas candidatas en ese orden.
// Línea real: Adams – Torre, Nueva Orleans, 1920 (jugadas de los PGN de Eric).
// Ejercicios comprobados con python-chess y Stockfish 17 (profundidad 15). Textos de Capi originales (CC BY 4.0).
// Stockfish (blancas; + favorece a las blancas), profundidad hasta 22, tras cada jugada pedida:
//   e2 Qxf7#: mate; e3 Qxg5: +11.7; e4 Re8#: mate; e5 Ne7+: +9.3; e6 Nxe5: +2.9;
//   línea: empieza +5.9, termina +9.5.

export default {
  id: 's50',
  numero: 3,
  titulo: 'Jaques, capturas y amenazas',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Jaques, capturas y amenazas',
      texto: 'Antes de mover, busca en este orden: jaques, capturas y amenazas.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: '3r2k1/5ppp/1b6/8/8/8/5PPP/3QR1K1 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Primero mira los jaques: la torre puede ir a e8.', hacer: [{ flecha: ['e1', 'e8'] }] },
        { di: 'Después las capturas: la dama puede comer en d8.', hacer: [{ limpiar: true }, { flecha: ['d1', 'd8'] }] },
        { di: 'Y al final las amenazas: jugadas que preparan algo.', hacer: [{ limpiar: true }] },
        { di: 'No juegues la primera que veas: revisa las tres listas.', hacer: [] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's50-e1',
        tipo: 'toca',
        modo: 'ajedrez',
        fen: '3r2k1/5ppp/8/8/8/8/5PPP/3QR1K1 w - - 0 1',
        objetivo: 'toca',
        acepta: { lista: ['e8'] },
        solucion: ['e8'],
        enunciado: 'Empieza por los jaques: toca la casilla donde la torre da jaque.',
        explicacion: 'Desde e8 la torre mira al rey.',
        pistas: { 'toca-otra': 'Sube por la columna e.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's50-e2',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '3qkb2/3ppppp/8/7Q/2B5/8/5PPP/6K1 w - - 0 1',
        objetivo: 'mate1',
        solucion: ['h5f7', 'c4f7'],
        enunciado: 'Mira los jaques y las capturas: una de ellas termina la partida.',
        explicacion: 'La dama come en f7 apoyada por el alfil: mate.',
        pistas: { 'no-cumple-objetivo': 'Busca una captura que además sea jaque.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: 'r5k1/5ppp/8/6q1/8/8/3Q1PPP/4R1K1 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Error típico: ver un jaque y jugarlo sin mirar más.', hacer: [{ flecha: ['e1', 'e8'] }] },
        { di: 'El jaque pierde la torre. La captura de dama era mejor.', hacer: [{ limpiar: true }, { flecha: ['d2', 'g5'] }] },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'Las tres listas',
      ejercicios: [
        {
          id: 's50-e3',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'r5k1/5ppp/8/6q1/8/8/3Q1PPP/4R1K1 w - - 0 1',
          objetivo: 'captura',
          solucion: ['d2g5'],
          enunciado: 'Hay un jaque y una captura. Elige con cuidado.',
          explicacion: 'Comer la dama vale mucho más que dar jaque.',
          destino: 'g5',
          pistas: { 'no-cumple-objetivo': '¿Qué captura gana la pieza más grande?' },
        },
        {
          id: 's50-e4',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '6k1/5ppp/1b6/8/8/8/5PPP/4R1K1 w - - 0 1',
          objetivo: 'mate1',
          solucion: ['e1e8'],
          enunciado: 'Busca el jaque que termina la partida.',
          explicacion: 'La última fila estaba sin guardia.',
          pistas: { 'no-cumple-objetivo': 'Primero los jaques.' },
        },
        {
          id: 's50-e5',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '2q3k1/5ppp/8/3N4/8/7P/5PP1/3R2K1 w - - 0 1',
          objetivo: 'llega',
          solucion: ['d5e7'], sinEstrella: true,
          enunciado: 'Un salto con jaque que también amenaza algo grande.',
          explicacion: 'Jaque y ataque a la dama: horquilla.',
          pieza: 'd5',
          destino: 'e7',
          pistas: { 'no-cumple-objetivo': 'Busca un jaque de caballo.', 'pieza-no-corresponde': 'Busca un jaque de caballo.' },
        },
        {
          id: 's50-e6',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '6k1/5ppp/p2p4/4r3/8/5N2/PP3PPP/6K1 w - - 0 1',
          objetivo: 'captura',
          solucion: ['f3e5'],
          enunciado: 'Tienes una captura muy buena aunque la pieza esté cuidada.',
          explicacion: 'Das un caballo y ganas una torre.',
          destino: 'e5',
          pistas: { 'no-cumple-objetivo': 'Compara lo que das con lo que ganas.' },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 's50-linea',
      titulo: 'La dama que no se puede comer',
      cabecera: 'Adams – Torre · Nueva Orleans, 1920',
      fen: '2r1r1k1/1p1q1ppp/3p1b2/p2P4/3Q4/5N2/PP2RPPP/4R1K1 w - - 0 18',
      lado: 'w',
      intro: 'Una partida muy famosa. La última fila negra es débil. Cada jugada blanca es una amenaza: la dama se ofrece una y otra vez.',
      pasos: [
        { san: 'Qg4 Qb5', di: 'Amenaza: la dama ataca. La dama negra se aparta y sigue cuidando la torre de e8.' },
        {
          san: 'Qc4 Qd7',
          di: 'La dama vuelve a ofrecerse. Si las negras la comen, la torre entra en e8 con mate.',
          hacer: [{ marcar: 'e8', tipo: 'pista' }],
        },
        { san: 'Qc7 Qb5', di: 'Otra oferta. Ninguna pieza negra puede dejar de cuidar la última fila.' },
        { san: 'a4 Qxa4', di: 'El peón espanta a la dama.' },
        { san: 'Re4 Qb5', di: 'La torre amenaza a la dama y prepara más.' },
        {
          san: 'Qxb7',
          di: 'Ya no hay casilla buena para la dama negra sin recibir mate. Adams ganó.',
          hacer: [{ marcar: 'b7', tipo: 'sol' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes buscar jaques, capturas y amenazas!' },
  ],
};
