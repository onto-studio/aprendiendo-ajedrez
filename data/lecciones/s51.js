// Superaventura: seguir «yo, él, yo» sin mover las piezas.
// Línea real: Réti – Tartakower, Viena, 1910 (jugadas de los PGN de Eric).
// Ejercicios comprobados con python-chess y Stockfish 17 (profundidad 15). Textos de Capi originales (CC BY 4.0).
// Stockfish (blancas; + favorece a las blancas), profundidad hasta 22, tras cada jugada pedida:
//   e1 Re8+: mate blanco en 1; e3 Rd8+: mate blanco en 1; e4 Qd8+: mate blanco en 2; e5 Bg5+: mate blanco en 1;
//   e6 Bd8#: mate; línea: empieza +0.4, termina mate.

export default {
  id: 's51',
  numero: 4,
  titulo: 'Calcular tres jugadas',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Calcular tres jugadas',
      texto: 'Piensa: yo juego, él responde, yo vuelvo a jugar. Todo sin tocar las piezas.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: '3r2k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Yo: la torre de delante va a e8 con jaque.', hacer: [{ flecha: ['e2', 'e8'] }] },
        { di: 'Él: solo puede comerla con su torre.', hacer: [{ mover: ['e2', 'e8'] }, { flecha: ['d8', 'e8'] }] },
        {
          di: 'Yo: la otra torre recupera y es mate.',
          hacer: [{ mover: ['d8', 'e8'] }, { mover: ['e1', 'e8'] }, { marcar: 'g8', tipo: 'objetivo' }],
        },
        { di: 'Antes de mover, mira cómo queda la posición al final.', hacer: [{ reiniciar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's51-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '3r2k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 1',
        objetivo: 'llega',
        solucion: ['e2e8'],
        enunciado: 'Yo, él, yo: hay mate en dos. Haz la primera jugada.',
        explicacion: 'Las negras comen y la otra torre remata.',
        pieza: 'e2',
        destino: 'e8',
        pistas: {
          'no-cumple-objetivo': 'Empieza con el jaque en la última fila.',
          'pieza-no-corresponde': 'Empieza con el jaque en la última fila.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's51-e2',
        tipo: 'toca',
        modo: 'ajedrez',
        fen: '3r2k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 1',
        objetivo: 'toca',
        acepta: { lista: ['d8'] },
        solucion: ['d8'],
        enunciado: 'Si das jaque en e8, ¿qué pieza negra responde? Tócala.',
        explicacion: 'La torre de d8 es la única que puede comer.',
        pistas: { 'toca-otra': 'Mira quién llega a e8.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: 'r3r1k1/5ppp/8/8/8/8/3Q1PPP/4R1K1 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Error típico: calcular solo tu jugada.', hacer: [{ flecha: ['e1', 'e8'] }] },
        {
          di: 'Él también juega: la otra torre recupera y pierdes material.',
          hacer: [{ limpiar: true }, { mover: ['e1', 'e8'] }, { mover: ['a8', 'e8'] }],
        },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'Tres jugadas en la cabeza',
      ejercicios: [
        {
          id: 's51-e3',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '2r3k1/5ppp/8/8/8/8/3R1PPP/3R2K1 w - - 0 1',
          objetivo: 'llega',
          solucion: ['d2d8'], sinEstrella: true,
          enunciado: 'Mate en dos: ¿qué torre empieza?',
          explicacion: 'La torre de delante da jaque y la otra remata.',
          pieza: 'd2',
          destino: 'd8',
          pistas: {
            'no-cumple-objetivo': 'Empieza con la torre que está adelante.',
            'pieza-no-corresponde': 'Empieza con la torre que está adelante.',
          },
        },
        {
          id: 's51-e4',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9',
          objetivo: 'llega',
          solucion: ['d3d8'], sinEstrella: true,
          enunciado: 'Partida real: hay mate en tres jugadas. ¿Cuál es el primer golpe?',
          explicacion: 'La dama se entrega para sacar al rey.',
          pieza: 'd3',
          destino: 'd8',
          pistas: {
            'no-cumple-objetivo': 'Un jaque muy valiente en la columna d.',
            'pieza-no-corresponde': 'Un jaque muy valiente en la columna d.',
          },
        },
        {
          id: 's51-e5',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 10',
          objetivo: 'llega',
          solucion: ['d2g5'], sinEstrella: true,
          enunciado: 'Sigue el plan: da jaque doble.',
          explicacion: 'Atacan el alfil y la torre a la vez: el rey tiene que huir.',
          pieza: 'd2',
          destino: 'g5',
          pistas: {
            'no-cumple-objetivo': 'El alfil se mueve y destapa a la torre.',
            'pieza-no-corresponde': 'El alfil se mueve y destapa a la torre.',
          },
        },
        {
          id: 's51-e6',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'rnb2b1r/ppk2ppp/2p5/4q1B1/4n3/8/PPP2PPP/2KR1BNR w - - 2 11',
          objetivo: 'mate1',
          solucion: ['g5d8'],
          enunciado: 'Último cálculo: da mate.',
          explicacion: 'El alfil da mate y la torre lo protege.',
          pistas: { 'no-cumple-objetivo': 'El alfil vuelve a la columna d.' },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 's51-linea',
      titulo: 'La partida de Réti',
      cabecera: 'Réti – Tartakower · Viena, 1910',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      lado: 'w',
      intro: 'Una de las partidas cortas más famosas. Réti vio tres jugadas por delante. Juega y calcula con él.',
      pasos: [
        { san: 'e4 c6', di: 'Las negras preparan d5.' },
        { san: 'd4 d5', di: 'Los peones pelean por el centro.' },
        { san: 'Nc3 dxe4', di: 'Las negras cambian en e4.' },
        { san: 'Nxe4 Nf6', di: 'El caballo negro ataca al blanco.' },
        { san: 'Qd3 e5', di: 'Réti defiende con la dama. Tartakower golpea el centro.' },
        { san: 'dxe5 Qa5+', di: 'Jaque de las negras para recuperar el peón.' },
        { san: 'Bd2 Qxe5', di: 'El alfil tapa y la dama come.' },
        { san: 'O-O-O Nxe4', di: 'Réti enroca largo y las negras comen el caballo. ¡Error!', hacer: [{ marcar: 'd8', tipo: 'pista' }] },
        { san: 'Qd8+ Kxd8', di: 'Yo: jaque de dama. Él: solo puede comerla.' },
        { san: 'Bg5+ Kc7', di: 'Yo: jaque doble. Él: el rey tiene que huir.' },
        { san: 'Bd8#', di: 'Y yo remato: jaque mate.', hacer: [{ marcar: 'c7', tipo: 'objetivo' }] },
      ],
      final: 'mate',
    },
    { tipo: 'premio', texto: '¡Ya sabes calcular tres jugadas!' },
  ],
};
