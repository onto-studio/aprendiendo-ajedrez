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
        { san: 'e4 d5', di: 'Blancas: el peón avanza a e4 y pelea por el centro. Negras: el peón avanza a d5, pelea por el centro y ataca al peón de e4.', hacer: [{ flecha: ['d5', 'e4'] }] },
        { san: 'exd5 Qxd5', di: 'Blancas: el peón come el peón de d5. Negras: la dama recupera en d5.' },
        { san: 'Nc3 Qa5', di: 'Blancas: el caballo sale a c3 y ataca a la dama de d5. Negras: la dama se aparta del ataque y va a la casilla a5.' },
        { san: 'd4 Nf6', di: 'Blancas: el peón avanza a d4 y pelea por el centro. Negras: el caballo sale a f6: una pieza más en juego.' },
        { san: 'Bd2 c6', di: 'Blancas: el alfil sale a d2 y defiende al caballo de c3. Negras: el peón avanza a c6.' },
        { san: 'Bd3 Bg4', di: 'Blancas: el alfil sale a d3: una pieza más en juego. Negras: el alfil sale a g4 y ataca a la dama de d1.', hacer: [{ flecha: ['g4', 'd1'] }] },
        { san: 'f3 Bh5', di: 'Blancas: el peón avanza a f3 y ataca al alfil de g4. Negras: el alfil se aparta del ataque y va a h5.' },
        { san: 'Nge2 Nbd7', di: 'Las negras dejan que les cambien el alfil de h5: era su alfil menos útil y a cambio ordenan mejor sus peones.' },
        { san: 'Nf4 Bg6', di: 'Blancas: el caballo va a f4. Negras: el alfil va a g6.' },
        { san: 'Nxg6 hxg6', di: 'Al recapturar con el peón h se abre la columna h. Si las blancas enrocan corto, la torre negra ya las está mirando.' },
        { san: 'Qe2 e6', di: 'Blancas: la dama va a e2 y clava al peón: no puede moverse sin dejar a su rey en jaque. Negras: el peón avanza a e6.' },
        { san: 'Ne4 Bb4', di: 'Las negras juegan Bb4: o cambian uno de los alfiles blancos o las obligan a mover el peón c, y así su rey queda menos seguro.' },
        { san: '', resumen: true, di: 'En resumen: Las negras cambian en g6 y la columna h queda medio abierta. El alfil sale a b4 con ganas de cambiarse.' },
        { san: 'c3 Be7', di: 'Blancas: el peón avanza a c3 y ataca al alfil de b4. Negras: el alfil se aparta del ataque, va a e7 y defiende al caballo de f6.' },
        { san: 'g3 Nxe4', di: 'Blancas: el peón avanza a g3. Negras: el caballo come el caballo de e4.' },
        { san: 'fxe4 Bg5', di: 'Dos consejos en una jugada: con poco espacio conviene cambiar piezas, y si el rival tiene dos alfiles, hay que cambiarle uno.' },
        { san: 'O-O Bxd2', di: 'Blancas: enrocan, el rey queda a salvo y defiende al peón de h2. Negras: el alfil come el alfil de d2.' },
        { san: 'Qxd2 c5', di: 'c5 golpea el centro blanco. Un centro grande parece fuerte, pero también es un blanco que hay que defender.' },
        { san: 'Qf2 O-O', di: 'Blancas: la dama va a f2 y defiende al peón de d4. Negras: enrocan y el rey queda a salvo.' },
        { san: '', resumen: true, di: 'En resumen: El centro se mueve: c5 ataca d4 y las negras enrocan cuando ya no hay peligro.' },
        { san: 'e5 Rad8', di: 'e5 le abre camino al alfil blanco, pero deja el peón de d4 atrasado: un punto débil para atacar.' },
        { san: 'Be4 cxd4', di: 'Blancas: el alfil va a e4 y ataca al peón de b7. Negras: el peón come el peón de d4.' },
        { san: 'cxd4 Nb8', di: 'Blancas: el peón recupera en d4. Negras: el caballo va a b8.' },
        { san: 'Rad1 Nc6', di: 'Blancas: la torre va a d1 y defiende al peón de d4. Negras: el caballo sale a c6: una pieza más en juego.' },
        { san: 'Rd3 Qb6', di: 'Blancas: la torre va a d3. Negras: la dama va a b6 y defiende al caballo de c6.' },
        { san: 'Rfd1 Rd7', di: 'Blancas: la torre va a d1. Negras: la torre va a d7 y defiende al peón de f7.' },
        { san: '', resumen: true, di: 'En resumen: La torre va a d8, el caballo vuelve por b8 a c6. Tres piezas miran a d4.' },
        { san: 'Rb3 Qa6', di: 'Blancas: la torre va a b3 y ataca a la dama de b6. Negras: la dama se aparta del ataque, va a la casilla a6 y ataca al peón de a2.', hacer: [{ flecha: ['a6', 'a2'] }] },
        { san: 'Ra3 Qb5', di: 'Blancas: la torre va a la casilla a3 y ataca a la dama de a6. Negras: la dama se aparta del ataque y va a b5.' },
        { san: 'Bxc6 bxc6', di: 'Blancas: el alfil come el caballo de c6 y ataca a la vez a la dama y a la torre. Negras: el peón recupera en c6.' },
        { san: 'Rf1 f5', di: 'Blancas: la torre va a f1, sin peones que la tapen. Negras: el peón avanza a f5.' },
        { san: 'b3', di: 'Blancas: el peón avanza a b3. Ojo: según la computadora, las blancas tenían algo mejor: el peón come en f6.' },
        { san: '', resumen: true, di: 'En resumen: Las blancas cambian en c6 y las negras contestan con f5, que ataca el centro.' },
        { san: 'Rfd8 Ra4', di: 'Negras: la torre va a d8, sin peones que la tapen. Blancas: la torre va a la casilla a4 y defiende al peón de d4.' },
        { san: 'c5 dxc5', reto: true, di: '¡Jugada clave! Las blancas deben elegir entre perder un peón o dejar entrar las torres negras hasta la segunda fila.' },
        { san: 'Rd2 Qf3', reto: true, di: '¡Jugada clave! La torre va a d2 y ataca a la dama de f2. Al final sales ganando material. Blancas: la dama se aparta del ataque, va a f3 y defiende al peón de b3.' },
        { san: 'Qxc5+ Kh1', di: 'Negras: la dama come el peón de c5, da jaque y ataca al peón. Blancas: el rey se aparta del ataque y va a h1.' },
        { san: 'Qc2 Rc4', di: 'Negras: la dama va a c2 y defiende al peón de f5. Blancas: la torre va a c4, sin peones que la tapen y ataca a la dama de c2.', hacer: [{ flecha: ['c4', 'c2'] }] },
        { san: 'Qxa2 Rh4', di: 'Negras: la dama come el peón de a2. Blancas: la torre va a h4 y defiende al peón de h2.' },
        { san: 'g5 Rh5', di: 'g5 deja la torre blanca muy lejos, sin poder volver a defender a su rey.', hacer: [{ flecha: ['h5', 'g5'] }] },
        { san: 'g4 Qc6', di: 'Negras: el peón avanza a g4 y ataca a la dama de f3. Blancas: la dama se aparta del ataque, va a c6 y ataca al peón de e6.', hacer: [{ flecha: ['c6', 'e6'] }] },
        { san: 'Qxb3 Rg5', reto: true, di: '¡Jugada clave! La dama come el peón de b3. Al final ganas la dama o su valor. Blancas: la torre va a g5 y clava al peón: no puede moverse sin dejar a su rey en jaque.' },
        { san: 'Rd1', reto: true, di: '¡Jugada clave! La torre va a d1 y ataca a la torre de f1. Las otras jugadas eran mucho peores.', hacer: [{ flecha: ['d1', 'f1'] }] },
        { san: '', resumen: true, di: 'En resumen: La torre entra en d2 y la dama come los peones sueltos del flanco de dama. Con peones de más, ganan.' },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la Escandinava! Dama pronto fuera, pero siempre a salvo.' },
  ],
};
