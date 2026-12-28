// Apertura 9: Defensa Escandinava (básica, con negras · peones centrales).
// Línea principal: 1.e4 d5 2.exd5 Qxd5 3.Nc3 Qa5 4.d4 Nf6 5.Nf3 c6 6.Bc4 Bf5 7.Bd2 e6 8.Qe2 Bb4 9.Ne5 Nbd7 10.Nxd7 Nxd7.
// Fuentes PGN de Eric (explorador): First Steps – The Scandinavian (Lakdawala), The Scandinavian 2nd Edition (Emms)
// e IM John Bartholomew's Scandinavian Defense. La línea principal, hasta 10…Nxd7, figura en Emms ("Tactical Breaks: Ex 2");
// las variantes 3…Qd6 4.d4 Nf6 5.Nf3 c6, 3…Qd8 4.d4 Nf6 5.Nf3 Bg4 6.h3 Bxf3 7.Qxf3 c6 y 2…Nf6 3.d4 Nxd5 4.c4 Nb6 están en Lakdawala.
// Stockfish (prof. 18): tras 10…Nxd7 la posición está equilibrada (+0,3 para las blancas); en la posición tras 3.Nc3 las retiradas
// ...Qa5, ...Qd6 y ...Qd8 valen casi lo mismo (+0,7 a +0,8), por eso las tres se enseñan.
// El niño lleva las negras (lado 'b'); los ejercicios usan la posición volteada (colores y filas invertidos) para que muevan las blancas.
// Las explicaciones son de Capi (originales, CC BY 4.0).

// Tras 1.e4 d5 2.exd5, con colores volteados: aquí la dama blanca de d1 recaptura en d4 (en la partida, 2…Qxd5).
const ESPEJO_RECAPTURA = 'rnbqkbnr/pppp1ppp/8/8/3p4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2';
// Tras 3.Nc3, con colores volteados: aquí la dama de d4 está atacada y se retira a a4 (en la partida, 3…Qa5).
const ESPEJO_DAMA_ATACADA = 'r1bqkbnr/pppp1ppp/2n5/8/3Q4/8/PPP1PPPP/RNB1KBNR w KQkq - 1 3';

export default {
  id: 'a09',
  numero: 9,
  titulo: 'Defensa Escandinava',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Defensa Escandinava',
      texto: 'La dama sale pronto, pero se pone a salvo a tiempo. Un desarrollo sencillo y directo.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a09-escandinava',
      titulo: 'Defensa Escandinava: 3…Qa5',
      cabecera: 'Defensa Escandinava · 3…Qa5 · Negras · peones centrales',
      lado: 'b',
      intro: 'Tú llevas las negras. En la Escandinava atacas el peón de e4 desde el primer movimiento y sacas la dama pronto. Es arriesgado, pero si la retiras a tiempo, tu juego es sencillo. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 d5',
          di: 'Las blancas abren con e4 y tú contestas d5 sin esperar: tu peón ataca al de e4. Es una forma directa de pelear por el centro desde el primer momento.',
          hacer: [{ marcar: ['d5'], tipo: 'zona' }, { flecha: ['d5', 'e4'] }],
        },
        {
          san: 'exd5',
          di: 'Las blancas se llevan el peón. Ahora tienes que recuperarlo enseguida. Tienes dos formas de hacerlo: con la dama o con el caballo.',
          hacer: [{ marcar: ['d5'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: '¿Y si 2…Nf6? (con el caballo)',
              san: 'Nf6 d4 Nxd5 c4 Nb6',
              di: 'Recuperas el peón con el caballo y la dama se queda en casa. Las blancas ganan espacio con d4 y c4, y tu caballo se retira a b6. Es otro camino: tu dama queda en casa, aunque las blancas ganan bastante espacio.',
            },
          ],
        },
        {
          san: 'Qxd5 Nc3',
          di: 'Recuperas el peón con la dama: sale pronto, por eso el rival ataca con Nc3 y gana un tiempo. Ahora la dama debe moverse. Tienes tres retiradas buenas; aquí aprendes Qa5.',
          hacer: [{ flecha: ['c3', 'd5'] }, { marcar: ['d5'], tipo: 'pista' }],
          variantes: [
            {
              nombre: '¿Y si 3…Qd6? (retirada central)',
              san: 'Qd6 d4 Nf6 Nf3 c6',
              di: 'La dama se queda en el centro, en d6. Igual sacas el caballo a f6 y apoyas el centro con c6. Es otra opción válida, parecida a Qa5.',
            },
            {
              nombre: '¿Y si 3…Qd8? (la dama a casa)',
              san: 'Qd8 d4 Nf6 Nf3 Bg4 h3 Bxf3 Qxf3 c6',
              di: 'La dama vuelve a su casilla. Pierdes un tiempo y las blancas ganan espacio, pero tu estructura queda sólida. Sacas el alfil a g4 y, tras el cambio en f3, apoyas el centro con c6.',
            },
          ],
        },
        {
          san: 'Qa5 d4',
          di: 'Qa5 saca la dama del ataque y la deja vigilando el caballo de c3: si se mueve el peón de d2, el caballo queda clavado al rey. Las blancas toman el centro con d4.',
          hacer: [{ flecha: ['a5', 'c3'] }, { marcar: ['a5'], tipo: 'luz' }],
        },
        {
          san: 'Nf6 Nf3',
          di: 'Sacas el caballo de g8: así desarrollas y vigilas el centro. Las blancas sacan también su caballo. Cada jugada saca una pieza más.',
          hacer: [{ marcar: ['f6'], tipo: 'sol' }],
        },
        {
          san: 'c6 Bc4',
          di: 'c6 le quita b5 y d5 al caballo blanco y apoya tu centro. Las blancas ponen el alfil en c4, apuntando a f7. Tu rey aún no enrocó, así que vigílalo.',
          hacer: [{ marcar: ['c6'], tipo: 'zona' }, { flecha: ['c4', 'f7'] }],
        },
        {
          san: 'Bf5 Bd2',
          di: 'Sacas tu alfil de c8 a f5, fuera de la cadena de peones, ¡antes de cerrar con e6! Las blancas usan Bd2 para desclavar el caballo. Ahora el caballo ya puede moverse.',
          hacer: [{ flecha: ['c8', 'f5'] }, { marcar: ['d2'], tipo: 'sol' }],
        },
        {
          san: 'e6 Qe2',
          di: 'e6 apoya el centro y abre la diagonal de tu alfil de f8, listo para enrocar. Las blancas ponen la dama en e2: protege al alfil de c4.',
          hacer: [{ marcar: ['e6'], tipo: 'zona' }, { marcar: ['f8'], tipo: 'luz' }],
        },
        {
          san: 'Bb4 Ne5',
          di: 'Bb4 vuelve a presionar el caballo de c3, que cuida el centro blanco. Las blancas contestan Ne5, un caballo avanzado y muy activo. Tranquilo: puedes cambiarlo.',
          hacer: [{ flecha: ['b4', 'c3'] }, { marcar: ['e5'], tipo: 'objetivo' }],
        },
        {
          san: 'Nbd7 Nxd7 Nxd7',
          di: 'Nbd7 ofrece cambiar el caballo avanzado y tú recapturas. Ya tienes todas las piezas menores fuera y puedes enrocar. Posición equilibrada: ¡todo salió como se planeó!',
          hacer: [{ marcar: ['d7'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a09-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: ESPEJO_RECAPTURA,
        objetivo: 'captura', destino: 'd4', solucion: ['d1d4'],
        enunciado: 'La Escandinava al revés. Te comieron un peón en d4. ¡Recupéralo con tu dama!',
        explicacion: 'Qxd4: recuperas el peón al instante. Con las negras sería ...Qxd5, la jugada principal.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de d1 sube por la columna d y come el peón.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a09-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: ESPEJO_DAMA_ATACADA,
        objetivo: 'llega', pieza: 'd4', destino: 'a4', solucion: ['d4a4'],
        enunciado: 'Un caballo ataca tu dama. Retírala por la fila a a4: ¡queda a salvo y activa!',
        explicacion: 'Qa4 salva la dama y presiona al caballo de c6. Con las negras sería ...Qa5.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de d4 se desliza por la fila hasta la casilla a4.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: 'r3k2r/pp1n1ppp/2p1p3/q4b2/1bBP4/2N5/PPPBQPPP/R3K2R w KQkq - 0 11',
      modo: 'suelta',
      pasos: [
        { di: 'Ya salió la apertura. ¿Y ahora qué? Estos son los planes del medio juego.', hacer: [] },
        { di: 'Tu plan: c6 y e6, alfil fuera de la cadena, y luego c5 contra d4.', hacer: [{ limpiar: true }, { flecha: ['c6', 'c5'] }] },
        { di: 'Lleva una torre a d8: ahí presiona el peón blanco.', hacer: [{ limpiar: true }, { marcar: ['d8'], tipo: 'zona' }, { flecha: ['d8', 'd4'] }] },
        { di: 'La dama desde a5 puede volver a c7 o b6 según convenga.', hacer: [{ limpiar: true }, { flecha: ['a5', 'c7'] }] },
        { di: 'Las blancas quieren un caballo en e5 y enroque largo o corto para atacar. Cambia ese caballo.', hacer: [{ limpiar: true }, { marcar: ['e5'], tipo: 'zona' }] },
      ],
    },
    // Partida modelo tomada de los PGN de la carpeta de ajedrez (solo jugadas); comentarios propios, revisada con Stockfish.
    {
      tipo: 'linea',
      modelo: true,
      id: 'a09-modelo',
      titulo: 'Partida modelo: presionar el peón de d4',
      cabecera: 'Dominguez Perez – Ivanchuk, 2012 · Negras',
      lado: 'b',
      intro: 'Ivanchuk lleva las negras. En la Escandinava, el objetivo es el peón blanco de d4: se le presiona con torres, caballo y el golpe c5.',
      pasos: [
        { san: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Bd2 c6 Bd3 Bg4 f3 Bh5 Nge2 Nbd7 Nf4 Bg6 Nxg6 hxg6 Qe2 e6 Ne4 Bb4', di: 'Las negras cambian en g6 y la columna h queda medio abierta. El alfil sale a b4 con ganas de cambiarse.' },
        { san: 'c3 Be7 g3 Nxe4 fxe4 Bg5 O-O Bxd2 Qxd2 c5 Qf2 O-O', di: 'El centro se mueve: c5 ataca d4 y las negras enrocan cuando ya no hay peligro.' },
        { san: 'e5 Rad8 Be4 cxd4 cxd4 Nb8 Rad1 Nc6 Rd3 Qb6 Rfd1 Rd7', di: 'La torre va a d8, el caballo vuelve por b8 a c6. Tres piezas miran a d4.' },
        { san: 'Rb3 Qa6 Ra3 Qb5 Bxc6 bxc6 Rf1 f5 b3', di: 'Las blancas cambian en c6 y las negras contestan con f5, que ataca el centro.' },
        { san: 'Rfd8 Ra4 c5 dxc5 Rd2 Qf3 Qxc5+ Kh1 Qc2 Rc4 Qxa2 Rh4 g5 Rh5 g4 Qc6 Qxb3 Rg5 Rd1', di: 'La torre entra en d2 y la dama come los peones sueltos del flanco de dama. Con peones de más, ganan.' },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la Escandinava! Dama pronto fuera, pero siempre a salvo.' },
  ],
};
