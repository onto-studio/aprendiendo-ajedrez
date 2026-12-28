// Apertura 7: Defensa Francesa (básica, con negras · peones centrales).
// Línea principal: 1.e4 e6 2.d4 d5 3.Nc3 Nf6 4.Bg5 Be7 5.e5 Nfd7 6.Bxe7 Qxe7 7.f4 O-O 8.Nf3 c5 9.Qd2 Nc6 10.dxc5 Nxc5.
// Fuentes PGN de Eric (explorador): cursos de la Defensa Francesa (Starting Out – The French; Short & Sweet – The French Defense;
// The Classical French – Move by Move; Play the French). Cada jugada de la línea principal y de las variantes figura ahí
// (la línea principal con 7…O-O 8.Nf3 c5 9.Qd2 Nc6 10.dxc5 Nxc5 aparece en dos cursos; 3.Nd2 c5, 3.e5 c5 y 3.exd5 exd5 tienen cientos de líneas).
// Stockfish (prof. 18): 8…c5 es la mejor jugada de la posición (+0,3 a +0,5 para las blancas: igualdad práctica);
// tras 10…Nxc5 la posición queda igualada (+0,2). Nc3 en el ejercicio 2 es la mejor jugada (empata con a3).
// El niño lleva las negras (lado 'b'); los ejercicios usan la posición volteada (colores y filas invertidos) para que muevan las blancas.
// Las explicaciones son de Capi (originales, CC BY 4.0).

// Tras 7…O-O 8.Nf3, con colores volteados: aquí c4 equivale al 8…c5 de las negras.
const ESPEJO_ANTES_DE_C5 = 'r2qkb1r/ppp3pp/2n2n2/3p1p2/3Pp3/4P3/PPPNQPPP/RNB2RK1 w kq - 2 8';
// Tras 9.Qd2, con colores volteados: aquí Nc3 equivale al 9…Nc6 de las negras.
const ESPEJO_ANTES_DE_NC6 = 'r3kb1r/pppq2pp/2n2n2/3p1p2/2PPp3/4P3/PP1NQPPP/RNB2RK1 w kq - 1 9';

export default {
  id: 'a07',
  numero: 7,
  titulo: 'Defensa Francesa',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Defensa Francesa',
      texto: 'Una muralla de peones en el centro y un golpe con ...c5 para romperla. Firme y con plan.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a07-francesa',
      titulo: 'Defensa Francesa: variante Clásica',
      cabecera: 'Defensa Francesa · variante Clásica 4.Bg5 · Negras · peones centrales',
      lado: 'b',
      intro: 'Tú llevas las negras. La Francesa levanta una cadena de peones (e6 y d5) y después la rompe con ...c5. Es una defensa sólida, con plan claro. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 e6',
          di: 'Las blancas abren con e4. Tú contestas e6: así preparas d5 para pelear por el centro, y tu peón de e6 queda protegido por el peón de f7.',
          hacer: [{ marcar: ['e6'], tipo: 'zona' }, { flecha: ['e6', 'd5'] }],
        },
        {
          san: 'd4 d5',
          di: 'Las blancas toman más centro con d4 y tú plantas d5, que ataca el peón de e4. Ahora tus peones de e6 y d5 se apoyan: ¡nace la cadena de la Francesa!',
          hacer: [{ marcar: ['e6', 'd5'], tipo: 'sol' }, { flecha: ['d5', 'e4'] }],
          variantes: [
            {
              nombre: '¿Y si 3.Nd2? (Tarrasch)',
              san: 'Nd2 c5 exd5 exd5 Ngf3 Nc6 Bb5 Bd6',
              di: 'El caballo defiende e4 sin clavarse. Tú atacas el centro con c5; si las blancas cambian en d5, recapturas con el peón y sacas piezas rápido: caballo a c6 y alfil a d6.',
            },
            {
              nombre: '¿Y si 3.e5? (Avance)',
              san: 'e5 c5 c3 Nc6 Nf3 Qb6',
              di: 'Las blancas avanzan y cierran el centro. Tú golpeas la base de su cadena (d4) con c5, sacas el caballo a c6 y pones la dama en b6 para presionar d4 y b2.',
            },
            {
              nombre: '¿Y si 3.exd5? (Cambio)',
              san: 'exd5 exd5 Bd3 Nc6 c3 Bd6',
              di: 'Cambian peones y el centro se abre: queda un juego simétrico. Tú sacas piezas con calma (Nc6, Bd6) y las blancas las suyas. Aquí gana quien juegue mejor, no quien memorice más.',
            },
          ],
        },
        {
          san: 'Nc3 Nf6',
          di: 'Nc3 defiende e4. Tú sacas el caballo a f6, que también ataca e4: con tu peón de d5 son dos atacantes. ¡Las blancas deben reaccionar!',
          hacer: [{ flecha: ['c3', 'e4'] }, { flecha: ['f6', 'e4'] }],
        },
        {
          san: 'Bg5 Be7',
          di: 'El alfil blanco clava tu caballo de f6 contra la dama. Tú contestas con Be7: rompes la clavada y preparas el enroque.',
          hacer: [{ flecha: ['g5', 'f6'] }, { marcar: ['e7'], tipo: 'luz' }],
        },
        {
          san: 'e5 Nfd7',
          di: 'e5 le quita su casilla a tu caballo y cierra el centro. Tú lo retiras a d7: desde allí vigila e5 y c5. Los peones blancos de d4 y e5 forman una cadena rival.',
          hacer: [{ marcar: ['d4', 'e5'], tipo: 'objetivo' }, { flecha: ['d7', 'e5'] }],
        },
        {
          san: 'Bxe7 Qxe7',
          di: 'Cambio de alfiles. Recapturas con la dama, que queda bien puesta en e7. Ojo: tu alfil de c8 está encerrado detrás de tu peón de e6. Es el punto flojo de la Francesa.',
          hacer: [{ marcar: ['c8'], tipo: 'pista' }, { marcar: ['e6'], tipo: 'zona' }],
        },
        {
          san: 'f4 O-O',
          di: 'Con f4 las blancas defienden su peón de e5 y toman espacio. Tú enrocas: rey a salvo y torre libre. Ahora toca atacar la cadena blanca por la base.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'Nf3 c5',
          di: '¡La ruptura! c5 golpea la base de la cadena blanca (d4). Es la jugada que da vida a la Francesa. Para Stockfish, 8…c5 es la mejor opción de las negras.',
          hacer: [{ flecha: ['c5', 'd4'] }, { marcar: ['d4'], tipo: 'objetivo' }],
        },
        {
          san: 'Qd2 Nc6',
          di: 'Sacas el caballo a c6 y presionas aún más el peón de d4: ahora lo atacan tu peón de c5 y tu caballo de c6. Ese peón blanco está bajo mucha presión.',
          hacer: [{ flecha: ['c6', 'd4'] }, { flecha: ['c5', 'd4'] }],
        },
        {
          san: 'dxc5 Nxc5',
          di: 'Las blancas cambian en c5 y tú recapturas con el caballo de d7, que ahora es una pieza activa. Posición casi igualada, con juego fluido y planes claros.',
          hacer: [{ marcar: ['c5'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a07-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: ESPEJO_ANTES_DE_C5,
        objetivo: 'llega', pieza: 'c2', destino: 'c4', solucion: ['c2c4'],
        enunciado: 'La Francesa, vista al revés. ¡Golpea la base de la cadena rival con tu peón de c!',
        explicacion: 'c4 es la ruptura de la Francesa: ataca la base de la cadena rival. Con las negras sería ...c5.',
        pistas: { 'no-cumple-objetivo': 'Avanza dos casillas el peón de c2. Ataca el peón de d5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a07-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: ESPEJO_ANTES_DE_NC6,
        objetivo: 'llega', pieza: 'b1', destino: 'c3', solucion: ['b1c3'],
        enunciado: 'Ya golpeaste con c4. Ahora suma otra pieza a la presión sobre el peón de d5: saca tu caballo de b1.',
        explicacion: 'Nc3 ataca d5 junto al peón de c4. Con las negras sería ...Nc6, presionando d4.',
        pistas: { 'no-cumple-objetivo': 'Tu caballo de b1 salta a c3, desde donde mira al peón de d5.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: 'r1b2rk1/pp2qppp/2n1p3/2npP3/5P2/2N2N2/PPPQ2PP/R3KB1R w KQ - 0 11',
      modo: 'suelta',
      pasos: [
        { di: 'Ya salió la apertura. ¿Y ahora qué? Estos son los planes del medio juego.', hacer: [] },
        { di: 'La columna c quedó medio abierta: pon ahí una torre y aprieta el peón de c2.', hacer: [{ limpiar: true }, { flecha: ['f8', 'c8'] }, { marcar: ['c2'], tipo: 'zona' }] },
        { di: 'El golpe contra el centro es f6: ataca el peón de e5 y abre tu torre.', hacer: [{ limpiar: true }, { flecha: ['f7', 'f6'] }] },
        { di: 'Si las blancas enrocan largo, avanza b5 y b4 para echar su caballo y llegar al rey.', hacer: [{ limpiar: true }, { flecha: ['b7', 'b5'] }] },
        { di: 'Las blancas quieren avanzar f5 y atacar tu rey. Vigila f5 y g7.', hacer: [{ limpiar: true }, { flecha: ['f4', 'f5'] }] },
      ],
    },
    // Partida modelo tomada de los PGN de la carpeta de ajedrez (solo jugadas); comentarios propios, revisada con Stockfish.
    {
      tipo: 'linea',
      modelo: true,
      id: 'a07-modelo',
      titulo: 'Partida modelo: ganar el flanco de dama',
      cabecera: 'Shirov – Morozevich, 2000 · Negras',
      lado: 'b',
      intro: 'Morozevich lleva las negras. La idea de la Francesa: c5 para golpear el centro, c4 para ganar espacio y atacar al rey que enroca largo.',
      pasos: [
        { san: 'e4 e6', di: 'Blancas: el peón avanza a e4 y pelea por el centro. Negras: el peón avanza a e6.' },
        { san: 'd4 d5', di: 'Blancas: el peón avanza a d4 y pelea por el centro. Negras: el peón avanza a d5, pelea por el centro y ataca al peón de e4.', hacer: [{ flecha: ['d5', 'e4'] }] },
        { san: 'Nc3 Nf6', di: 'Blancas: el caballo sale a c3 y defiende al peón de e4. Negras: el caballo sale a f6 y defiende al peón de d5.' },
        { san: 'Bg5 Be7', di: 'Blancas: el alfil sale a g5: una pieza más en juego. Negras: el alfil sale a e7 y defiende al caballo de f6.' },
        { san: 'e5 Nfd7', di: 'Blancas: el peón avanza a e5, pelea por el centro y ataca al caballo de f6. Negras: el caballo se aparta del ataque y va a d7.' },
        { san: 'Bxe7 Qxe7', di: 'Blancas: el alfil come el alfil de e7 y ataca a la dama de d8. Negras: la dama recupera en e7.' },
        { san: 'f4 a6', di: 'Blancas: el peón avanza a f4 y defiende al peón de e5. Negras: el peón avanza a la casilla a6.' },
        { san: 'Nf3 c5', di: 'Blancas: el caballo sale a f3 y defiende al peón de e5. Negras: el peón avanza a c5.' },
        { san: 'Qd2 Nc6', di: 'Blancas: la dama va a d2. Negras: el caballo sale a c6: una pieza más en juego.' },
        { san: 'O-O-O c4', di: 'Blancas: enrocan y el rey queda a salvo. Negras: el peón avanza a c4.' },
        { san: 'f5', di: 'Blancas: el peón avanza a f5.' },
        { san: '', resumen: true, di: 'En resumen: Las negras empujan c5 y Nc6, y luego c4. El centro queda cerrado y cada bando ataca por un lado.' },
        { san: 'Nb6 fxe6', di: 'Negras: el caballo va a b6 y defiende al peón de c4. Blancas: el peón come el peón de e6.' },
        { san: 'fxe6 h4', di: 'Negras: el peón recupera en e6. Blancas: el peón avanza a h4.' },
        { san: 'Bd7 h5', di: 'Negras: el alfil sale a d7: una pieza más en juego. Blancas: el peón avanza a h5.' },
        { san: 'O-O-O h6', di: 'Negras: enrocan y el rey queda a salvo. Blancas: el peón avanza a h6.' },
        { san: 'gxh6 Rxh6', di: 'Negras: el peón come el peón de h6. Blancas: la torre recupera en h6.' },
        { san: 'Rdg8 Qf4', di: 'Negras: la torre va a g8, sin peones que la tapen. Blancas: la dama va a f4 y defiende al peón de e5.' },
        { san: 'Be8', di: 'Negras: el alfil va a e8.' },
        { san: '', resumen: true, di: 'En resumen: Las blancas abren con f5 y h6. Las negras sacan el alfil por d7 y e8, y llevan la torre a g8 para defenderse.' },
        { san: 'Qf6 Bg6', di: 'Blancas: la dama va a f6. Negras: el alfil sale a g6 y defiende al peón de h7.' },
        { san: 'g4 Qe8', di: 'Blancas: el peón avanza a g4. Negras: la dama va a e8 y defiende al alfil de g6.' },
        { san: 'Bg2 Rf8', di: 'Blancas: el alfil sale a g2: una pieza más en juego. Negras: la torre va a f8, sin peones que la tapen y ataca a la dama de f6.', hacer: [{ flecha: ['f8', 'f6'] }] },
        { san: 'Qh4 Nb4', di: 'Blancas: la dama se aparta del ataque y va a h4. Negras: el caballo va a b4 y defiende al peón de d5.' },
        { san: 'Rd2', di: 'Blancas: la torre va a d2 y defiende al peón de c2.' },
        { san: 'Na4 a3', reto: true, di: '¡Jugada clave! El caballo va a la casilla a4. Las otras jugadas eran mucho peores. Blancas: el peón avanza a la casilla a3 y ataca al caballo de b4.', hacer: [{ flecha: ['a3', 'b4'] }] },
        { san: 'Nxc3', reto: true, di: '¡Jugada clave! El caballo come el caballo de c3 y amenaza dar mate. Es un sacrificio: El rival tiene que defenderse del mate.' },
        { san: '', resumen: true, di: 'En resumen: Na4 y Nb4 se lanzan sobre el rey blanco. El caballo entra en c3 y rompe su escudo de peones.' },
        { san: 'bxc3', di: 'Blancas: el peón recupera en c3 y ataca al caballo de b4.', hacer: [{ flecha: ['c3', 'b4'] }] },
        { san: 'Qa4 cxb4', reto: true, di: '¡Jugada clave! La dama va a la casilla a4 y ataca al peón de a3. Es un sacrificio. La idea es seguir así: la dama come el peón de a3, da jaque y ataca al peón. Blancas: el peón come el caballo de b4.' },
        { san: 'Qxa3+', di: 'Negras: la dama come el peón de a3, da jaque y ataca al peón.', hacer: [{ flecha: ['a3', 'b4'] }] },
        { san: '', resumen: true, di: 'En resumen: La dama llega a a4 y a3. El rey blanco queda sin peones que lo protejan.' },
        { san: 'Kd1 Rxf3', di: 'Blancas: el rey se aparta del ataque y va a d1. Negras: la torre come el caballo de f3.' },
        { san: 'Qe7', di: 'Blancas: la dama va a e7 y ataca al peón de e6.', hacer: [{ flecha: ['e7', 'e6'] }] },
        { san: 'Re3 Qxe6+', reto: true, di: '¡Jugada clave! La torre se aparta del ataque, va a e3 y amenaza dar mate. Lleva al mate: el rey rival ya no escapa (mate en 12). Blancas: la dama come el peón de e6, da jaque y ataca al peón.', hacer: [{ flecha: ['e6', 'd5'] }] },
        { san: 'Kb8 Qd6+', di: 'Negras: el rey se aparta del ataque, va a b8 y queda una amenaza de mate. Blancas: la dama va a d6, da jaque y ataca al peón.', hacer: [{ flecha: ['d6', 'd5'] }] },
        { san: 'Ka8 Re2', di: 'Negras: el rey se aparta del ataque, va a la casilla a8 y queda una amenaza de mate. Blancas: la torre va a e2.' },
        { san: 'Qa1+ Kd2', reto: true, di: '¡Jugada clave! La dama va a la casilla a1, da jaque y ataca al peón. Lleva al mate: el rey rival ya no escapa (mate en 7). Blancas: el rey se aparta del ataque, va a d2 y ataca a la torre de e3.', hacer: [{ flecha: ['d2', 'e3'] }] },
        { san: 'Qc3+', di: 'Negras: la dama va a c3, da jaque y ataca al peón.', hacer: [{ flecha: ['c3', 'd4'] }] },
        { san: '', resumen: true, di: 'En resumen: Las negras siguen dando jaques con dama y torre. Su ataque llegó primero.' },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la Francesa! Cadena de peones, enroque y ruptura con ...c5.' },
  ],
};
