// Apertura básica 14: Siciliana, la idea (variante clásica, con blancas). 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 Nc6 6.Bg5 e6 7.Qd2 a6 8.O-O-O Bd7 9.f4 Be7 10.Nf3 b5
// Fuentes PGN (cursos de Eric): "Lifetime Repertoires: Classical Sicilian" (Shankland, línea 9.f4 con 10.Nf3 y la variante 9.f3 ...Nxd4 10.Qxd4) y
// "Play the Classical Sicilian" (Kanmazalp, 6.Be2 e5 7.Nb3 Be7 8.O-O O-O 9.Be3). Cada jugada (principal y variantes) se buscó con tools/explorar-apertura.mjs.
// Variantes: 6.Be2 e5 7.Nb3 Be7 8.O-O O-O 9.Be3; 7…Be7 8.O-O-O O-O 9.f4 Nxd4 10.Qxd4 Qa5; 9.f3 Nxd4 10.Qxd4 Be7.
// Comprobado con Stockfish (prof. 18): la línea principal termina en +0,4; las tres variantes quedan entre 0,0 y +0,5, es decir, posiciones parejas con ligera ventaja de quien mueve primero.
// Evito la Najdorf (5…a6), que tiene su propia lección. Estilo: peones centrales. Las explicaciones de Capi son originales (CC BY 4.0).

const TRAS_CXD4 = 'rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4';
const TRAS_NC6 = 'r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 3 6';

export default {
  id: 'a14',
  numero: 14,
  titulo: 'Siciliana: la idea',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Siciliana: la idea',
      texto: 'Las negras cambian un peón del borde por tu peón del centro. ¿Quién sale ganando? ¡Vamos a verlo!',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a14-clasica',
      titulo: 'Siciliana clásica: el peón de c por el de d',
      cabecera: 'Siciliana · Variante clásica con 6.Bg5 · con blancas · peones centrales',
      lado: 'w',
      intro: 'Contra 1.e4 las negras suelen jugar la Siciliana. La idea: cambiar su peón de c por tu peón de d, que es central. Tú respondes sacando todas tus piezas y enrocando largo para atacar.',
      pasos: [
        {
          san: 'e4 c5',
          di: 'Abres con el peón de rey. Las negras contestan c5: un peón del borde que vigila d4, una casilla en pleno centro.',
          hacer: [{ flecha: ['c5', 'd4'] }, { marcar: ['d4'], tipo: 'objetivo' }],
        },
        {
          san: 'Nf3 d6',
          di: 'Tu caballo sale a f3 y apunta a d4. Las negras juegan d6: protegen la casilla e5 y abren camino a su alfil de c8.',
          hacer: [{ flecha: ['f3', 'd4'] }, { marcar: ['e5'], tipo: 'pista' }],
        },
        {
          san: 'd4 cxd4',
          di: 'Empujas tu peón de d y las negras lo comen. ¡Esa es la idea! Cambian su peón del borde por tu peón central y tú ganas desarrollo.',
          hacer: [{ marcar: ['d4'], tipo: 'zona' }, { flecha: ['c5', 'd4'] }],
        },
        {
          san: 'Nxd4 Nf6',
          di: 'Recuperas el peón con el caballo, que queda en el centro, muy bien colocado. El caballo negro sale a f6 y ataca tu peón de e4.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }, { flecha: ['f6', 'e4'] }],
        },
        {
          san: 'Nc3 Nc6',
          di: 'Tu otro caballo protege e4. El caballo negro sale a c6 y presiona a tu caballo de d4: ahora la lucha es entre piezas.',
          hacer: [{ flecha: ['c3', 'e4'] }, { flecha: ['c6', 'd4'] }],
          variantes: [
            {
              nombre: '6.Be2: algo más tranquilo',
              san: 'Be2 e5 Nb3 Be7 O-O O-O Be3',
              di: 'Con Be2 te preparas para enrocar corto. Las negras juegan e5 y echan a tu caballo con un peón central; este se retira a b3 y tú sigues con un desarrollo sencillo.',
            },
          ],
        },
        {
          san: 'Bg5 e6',
          di: 'Tu alfil presiona al caballo de f6, que defiende el centro negro. Las negras juegan e6: sale su alfil de f8 y d5 queda vigilada.',
          hacer: [{ flecha: ['g5', 'f6'] }, { marcar: ['f8'], tipo: 'luz' }],
        },
        {
          san: 'Qd2',
          di: 'La dama sale para dejar que la torre de a1 se mueva y prepara el enroque largo. Aquí las negras tienen varias ideas.',
          hacer: [{ marcar: ['d2'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '7…Be7: enroque rápido',
              san: 'Be7 O-O-O O-O f4 Nxd4 Qxd4 Qa5',
              di: 'Las negras sacan el alfil y enrocan pronto. Tú enrocas largo y juegas f4; ellos cambian caballos en d4 y su dama mira a tu alfil de g5, que sigue protegido por el peón de f4.',
            },
          ],
        },
        {
          san: 'a6 O-O-O',
          di: 'a6 prepara b5. Tú enrocas largo: el rey se va al flanco de dama y la torre llega a d1, mirando hacia el centro. Los reyes están en lados distintos.',
          hacer: [{ marcar: ['c1', 'd1'], tipo: 'luz' }],
        },
        {
          san: 'Bd7',
          di: 'El alfil negro sale a d7, junto a su caballo de c6, y deja su torre libre para el futuro.',
          hacer: [{ marcar: ['d7'], tipo: 'pista' }],
          variantes: [
            {
              nombre: '9.f3: apoyar e4',
              san: 'f3 Nxd4 Qxd4 Be7',
              di: 'f3 protege el peón de e4 con otro peón. Las negras cambian caballos en d4 y tú recapturas con la dama, bien puesta en el centro.',
            },
          ],
        },
        {
          san: 'f4 Be7',
          di: 'f4 da más espacio a tus peones y prepara e5. El alfil negro va a e7 para enrocar corto.',
          hacer: [{ marcar: ['f4'], tipo: 'sol' }, { flecha: ['e7', 'g5'] }],
        },
        {
          san: 'Nf3 b5',
          di: 'Retiras el caballo a f3 para proteger e5 y reforzar el centro. Las negras avanzan b5: tú juegas en el centro y contra su rey; ellas, en el flanco de dama.',
          hacer: [{ marcar: ['b5'], tipo: 'pista' }, { marcar: ['e5'], tipo: 'zona' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a14-e1', tipo: 'mueve', modo: 'ajedrez', fen: TRAS_CXD4,
        objetivo: 'llega', pieza: 'f3', destino: 'd4', solucion: ['f3d4'],
        enunciado: 'Las negras comieron tu peón de d4. ¡Recupéralo con tu caballo de f3!',
        explicacion: 'Nxd4 recupera el peón y deja al caballo en el centro.',
        pistas: { 'pieza-no-corresponde': 'Usa el caballo que está en f3.', 'no-cumple-objetivo': 'El caballo salta hacia delante y a la izquierda, a la casilla del peón comido.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a14-e2', tipo: 'mueve', modo: 'ajedrez', fen: TRAS_NC6,
        objetivo: 'llega', pieza: 'c1', destino: 'g5', solucion: ['c1g5'],
        enunciado: 'Saca tu alfil de c1 a g5 para presionar al caballo de f6.',
        explicacion: 'Bg5 ataca al caballo, que defiende el centro negro.',
        pistas: { 'pieza-no-corresponde': 'Usa el alfil de casillas oscuras.', 'no-cumple-objetivo': 'El alfil sube en diagonal por el flanco de rey, hasta la quinta fila.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: 'r2qk2r/3bbppp/p1nppn2/1p4B1/4PP2/2N2N2/PPPQ2PP/2KR1B1R w kq - 0 11',
      modo: 'suelta',
      pasos: [
        { di: 'Ya salió la apertura. ¿Y ahora qué? Estos son los planes del medio juego.', hacer: [] },
        { di: 'Con enroques opuestos, gana quien ataque primero: peones de g y h hacia su rey.', hacer: [{ limpiar: true }, { flecha: ['g2', 'g4'] }, { flecha: ['h2', 'h4'] }] },
        { di: 'La columna d es tuya: dobla torres ahí y vigila el peón de d6.', hacer: [{ limpiar: true }, { flecha: ['d1', 'd6'] }] },
        { di: 'La casilla d5 es ideal para un caballo si las negras juegan e5.', hacer: [{ limpiar: true }, { marcar: ['d5'], tipo: 'zona' }] },
        { di: 'Las negras atacan con b4 y la columna c. Ten a mano la jugada Kb1.', hacer: [{ limpiar: true }, { flecha: ['b5', 'b4'] }] },
      ],
    },
    // Partida modelo tomada de los PGN de la carpeta de ajedrez (solo jugadas); comentarios propios, revisada con Stockfish.
    {
      tipo: 'linea',
      modelo: true,
      id: 'a14-modelo',
      titulo: 'Partida modelo: enroques opuestos y la columna d',
      cabecera: 'Leko – Morozevich, 2007 · Blancas',
      lado: 'w',
      intro: 'Leko con las blancas contra la Siciliana. Rey a la izquierda, presión en la columna d y en las casillas blancas.',
      pasos: [
        { san: 'e4 c5', di: 'Blancas: el peón avanza a e4 y pelea por el centro. Negras: el peón avanza a c5.' },
        { san: 'Nf3 d6', di: 'Blancas: el caballo sale a f3: una pieza más en juego. Negras: el peón avanza a d6.' },
        { san: 'd4 cxd4', di: 'Blancas: el peón avanza a d4 y pelea por el centro. Negras: el peón come el peón de d4.' },
        { san: 'Nxd4 Nf6', di: 'Blancas: el caballo recupera en d4. Negras: el caballo sale a f6 y ataca al peón de e4.', hacer: [{ flecha: ['f6', 'e4'] }] },
        { san: 'Nc3 Nc6', di: 'Blancas: el caballo sale a c3 y defiende al peón de e4. Negras: el caballo sale a c6: una pieza más en juego.' },
        { san: 'Bg5 e6', di: 'Blancas: el alfil sale a g5: una pieza más en juego. Negras: el peón avanza a e6.' },
        { san: 'Qd2 a6', di: 'Blancas: la dama va a d2. Negras: el peón avanza a la casilla a6.' },
        { san: 'O-O-O Bd7', di: 'Blancas: enrocan y el rey queda a salvo. Negras: el alfil sale a d7 y defiende al caballo de c6.' },
        { san: 'f3 Be7', di: 'Blancas: el peón avanza a f3 y defiende al peón de e4. Negras: el alfil sale a e7 y defiende al caballo de f6.' },
        { san: 'Be3 h5', di: 'Blancas: el alfil va a e3 y defiende al caballo de d4. Negras: el peón avanza a h5.' },
        { san: 'Kb1 Qc7', di: 'Blancas: el rey va a b1. Negras: la dama va a c7 y defiende al caballo de c6.' },
        { san: '', resumen: true, di: 'En resumen: Las blancas enrocan largo, ponen f3 y el rey en b1. Primero seguridad, después el juego.' },
        { san: 'Nxc6 bxc6', di: 'Blancas: el caballo come el caballo de c6. Negras: el peón recupera en c6.' },
        { san: 'Bf4 e5', di: 'Blancas: el alfil va a f4. Negras: el peón avanza a e5, pelea por el centro y ataca al alfil de f4.', hacer: [{ flecha: ['e5', 'f4'] }] },
        { san: 'Bg5 Be6', di: 'Blancas: el alfil se aparta del ataque y va a g5. Negras: el alfil va a e6.' },
        { san: 'Bxf6 gxf6', di: 'Blancas: el alfil come el caballo de f6 y ataca al peón de g7. Negras: el peón recupera en f6.' },
        { san: 'f4 a5', di: 'Blancas: el peón avanza a f4. Negras: el peón avanza a la casilla a5.' },
        { san: 'f5 Bd7', di: 'Blancas: el peón avanza a f5 y ataca al alfil de e6. Negras: el alfil se aparta del ataque y va a d7.' },
        { san: 'a4', di: 'Blancas: el peón avanza a la casilla a4.' },
        { san: '', resumen: true, di: 'En resumen: El caballo se cambia en c6, el alfil se come el caballo de f6 y f4-f5 encierra las piezas negras.' },
        { san: 'Rb8 Bc4', di: 'Negras: la torre va a b8, sin peones que la tapen y clava al peón: no puede moverse sin dejar a su rey en jaque. Blancas: el alfil sale a c4: una pieza más en juego.' },
        { san: 'Rb4 Bb3', di: 'Negras: la torre va a b4 y ataca al alfil de c4. Blancas: el alfil se aparta del ataque, va a b3 y defiende al peón de a4.' },
        { san: 'Qb6 Rhe1', di: 'Negras: la dama va a b6. Blancas: la torre va a e1 y defiende al peón de e4.' },
        { san: 'Rd4 Qe2', di: 'Negras: la torre va a d4 y ataca a la dama de d2. Blancas: la dama se aparta del ataque, va a e2 y defiende al peón de e4.' },
        { san: 'Rxd1+ Rxd1', di: 'Negras: la torre come la torre de d1 y da jaque. Blancas: la torre recupera en d1.' },
        { san: 'Qc5 Rd3', di: 'Negras: la dama va a c5 y defiende al peón de d6. Blancas: la torre va a d3 y defiende al caballo de c3.' },
        { san: '', resumen: true, di: 'En resumen: Bc4 y Bb3 dominan la diagonal. Las torres se colocan y se cambian por la columna d.' },
        { san: 'h4 Rh3', di: 'Negras: el peón avanza a h4. Blancas: la torre va a h3.' },
        { san: 'Bd8 Ka2', di: 'Negras: el alfil va a d8. Blancas: el rey va a la casilla a2.' },
        { san: 'Kf8 Qe1', di: 'Negras: el rey va a f8. Blancas: la dama va a e1 y defiende al caballo de c3.' },
        { san: 'Be8 Rxh4', di: 'Negras: el alfil va a e8 y defiende al peón de f7. Blancas: la torre come el peón de h4 y ataca a la torre de h8.', hacer: [{ flecha: ['h4', 'h8'] }] },
        { san: '', resumen: true, di: 'En resumen: La torre pasa a h3 y gana el peón de h4. Las negras no pueden defender todo.' },
        { san: 'Rxh4 Qxh4', di: 'Negras: la torre recupera en h4 y ataca al peón de h2. Blancas: la dama recupera en h4.' },
        { san: 'Qg1', di: 'Negras: la dama va a g1 y ataca al peón de g2. Ojo: según la computadora, las negras tenían algo mejor: el rey va a g8.', hacer: [{ flecha: ['g1', 'g2'] }] },
        { san: 'Qh8+ Ke7', reto: true, di: '¡Jugada clave! La dama va a h8 y da jaque. La idea es seguir así: el peón avanza a h4. Negras: el rey se aparta del ataque, va a e7 y defiende al peón de f6.' },
        { san: 'h4 d5', di: 'Blancas: el peón avanza a h4. Negras: el peón avanza a d5 y pelea por el centro.' },
        { san: 'exd5 Qxg2', di: 'Blancas: el peón come el peón de d5. Negras: la dama come el peón de g2.' },
        { san: 'h5', di: 'Blancas: el peón avanza a h5.' },
        { san: '', resumen: true, di: 'En resumen: La dama entra en h8 y el peón h corre hacia coronar. Ese peón pasado decide.' },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la idea de la Siciliana! Las negras cambian un peón del borde por uno central, y tú sacas piezas y enrocas largo.' },
  ],
};
