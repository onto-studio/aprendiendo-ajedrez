// Intermedia 2: Defensa Berlinesa (negras). Muro de Berlín 1.e4 e5 2.Nf3 Nc6 3.Bb5 Nf6 4.O-O Nxe4 5.d4 Nd6 6.Bxc6 dxc6 7.dxe5 Nf5 8.Qxd8+ Kxd8
// y la respuesta tranquila 4.d3 (Anti-Berlín). Estilo de las dos líneas: peones centrales.
// Fuentes PGN de Eric (solo jugadas, los comentarios son de Capi): cursos 'GermanMC - Ruy Lopez - Masterclass Edition' (Berlin Defense 2-4),
// 'Kiril Georgiev - Play the Berlin against Ruy Lopez' (9.Nc3 y 5.Re1), 'John Emms - Easy Guide to the Ruy Lopez', 'Short & Sweet - The Ruy Lopez'
// (4.d3 Bc5 5.Bxc6) y 'Grandelius - The Grand Ruy Lopez' (Anti-Berlín 5.c3). El orden de jugadas 9.h3 Ke8 10.Nc3 está en 'Berlin Defense 4' de GermanMC.
// Stockfish (prof. 16-18): la línea del Muro termina en +0.17 y la Anti-Berlín en +0.59 para las blancas (ventaja pequeña: posiciones sanas para las
// negras); 4.d3 Bc5 5.Bxc6 dxc6 6.Nbd2 O-O 7.Nc4 Nd7 queda en +0.09; 5.Re1 Nd6 … 8.Rxe5 O-O en +0.28.

const FEN_ANTES_NXE4 = 'rnbq1rk1/pppp1ppp/5n2/4p3/1b2P3/2N2N2/PPPP1PPP/R1BQKB1R w KQ - 5 4';
const FEN_ANTES_ND6 = 'rnbq1rk1/ppp2ppp/5n2/3pN3/1b2P3/2N5/PPPP1PPP/R1BQKB1R w KQ - 0 5';
const FEN_ANTES_KXD8 = 'rnb2rk1/ppp2ppp/5n2/8/4pN2/2P5/PPP2PPP/R1BqKB1R w KQ - 0 8';
const FEN_ANTES_H5 = 'r1b2rk1/ppp2pp1/2n2n1p/8/4pN2/2P5/PPP2PPP/R1B1KB1R w - - 2 10';
const FEN_MURO = 'r3k2r/ppp1bpp1/2p1b3/4Pn1p/5B2/2N2N1P/PPP2PP1/3R1RK1 w - - 4 13';

// Los tres primeros pasos son iguales en las dos líneas (DRY).
const P = {
  e4: {
    san: 'e4 e5',
    di: 'Las blancas abren con e4 y tú contestas e5: el centro también es tuyo. Es la base de todo lo que viene.',
    hacer: [{ marcar: ['e4', 'e5'], tipo: 'zona' }],
  },
  nc6: {
    san: 'Nf3 Nc6',
    di: 'El caballo blanco ataca e5 y tu caballo lo defiende. Hasta aquí es igual en muchas aperturas: la siguiente jugada blanca decide cuál es.',
    hacer: [{ flecha: ['f3', 'e5'] }, { flecha: ['c6', 'e5'] }],
  },
};

export default {
  id: 'i02',
  numero: 2,
  titulo: 'Defensa Berlinesa',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Defensa Berlinesa',
      texto: 'Una defensa con fama de roca: se cambian las damas pronto y el rey negro se queda muy cómodo en el centro. Con negras.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'i02-muro',
      titulo: 'El Muro de Berlín: 4.O-O Nxe4',
      cabecera: 'Defensa Berlinesa, Muro de Berlín · Negras · peones centrales',
      lado: 'b',
      intro: 'Tú llevas las negras. Contra 3.Bb5 sacas el caballo a f6 en vez de jugar a6. Pronto se cambian las damas, y verás por qué esa posición es tan firme.',
      pasos: [
        P.e4,
        P.nc6,
        {
          san: 'Bb5 Nf6',
          di: 'El alfil presiona a tu caballo defensor. En lugar de a6, tú atacas e4 con Nf6: es la Berlinesa. Tu plan es simple: piezas activas y rey a salvo.',
          hacer: [{ flecha: ['f6', 'e4'] }],
          variantes: [{
            nombre: '¿Y si 4.d3?',
            san: 'd3 Bc5 c3 O-O',
            di: 'Las blancas evitan el cambio de damas con una jugada tranquila. Tú sacas el alfil a c5 y enrocas: tienes una línea completa más abajo.',
          }],
        },
        {
          san: 'O-O Nxe4',
          di: 'Las blancas enrocan y tú te comes el peón de e4 con el caballo. Parece que ganaste un peón, pero las blancas lo recuperarán enseguida: es parte del plan.',
          hacer: [{ marcar: ['e4'], tipo: 'x' }],
          variantes: [{
            nombre: '¿Y si 5.Re1?',
            san: 'Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O',
            di: 'La torre ataca tu caballo, que retrocede a d6. Cambias piezas y enrocas: así evitas el Muro y llegas a una posición igual de sólida.',
          }],
        },
        {
          san: 'd4 Nd6',
          di: 'Las blancas toman espacio con d4. Tu caballo se retira a d6: desde allí ataca el alfil de b5, y esa es la clave de la jugada.',
          hacer: [{ flecha: ['d6', 'b5'] }],
        },
        {
          san: 'Bxc6 dxc6',
          di: 'Las blancas cambian el alfil por tu caballo. Recapturas con el peón de d: abres la diagonal de tu alfil de c8, aunque ahora tienes peones doblados en c.',
          hacer: [{ marcar: ['c6', 'c7'], tipo: 'zona' }],
        },
        {
          san: 'dxe5 Nf5',
          di: 'Capturan e5 y atacan tu caballo. Lo retiras a f5: la columna d queda abierta y las dos damas se miran de frente.',
          hacer: [{ flecha: ['d6', 'f5'] }],
        },
        {
          san: 'Qxd8+ Kxd8',
          di: 'Las damas se cambian y tú recapturas con el rey. Parece raro, pero sin damas el rey en el centro está seguro: es el famoso Muro de Berlín.',
          hacer: [{ marcar: ['d8'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '¿Y si 9.Nc3?',
              san: 'Nc3 Ke8 h3 h5 Bf4 Be6 Rad1 Bb4',
              di: 'Si desarrollan primero el caballo, tu rey vuelve a e8 y juegas h5, como en la línea principal. Luego Be6 y Bb4: tus alfiles se activan.',
            },
            {
              nombre: '¿Y si 9.Rd1?',
              san: 'Rd1 Ke8',
              di: 'Con Rd1 las blancas usan la columna abierta. Tu rey retrocede a e8 y sale de la línea de fuego: todo sigue en orden.',
            },
          ],
        },
        {
          san: 'h3 Ke8',
          di: 'h3 le quita la casilla g4 a tu alfil. Tu rey vuelve a e8: sale de la columna d, por donde las torres blancas querrán entrar.',
          hacer: [{ flecha: ['d8', 'e8'] }],
        },
        {
          san: 'Nc3 h5',
          di: 'h5 es una jugada típica: impide g4, que atacaría tu caballo de f5. Así tu caballo queda firme en su puesto.',
          hacer: [{ marcar: ['h5'], tipo: 'sol' }, { marcar: ['g4'], tipo: 'x' }],
        },
        {
          san: 'Bf4 Be7',
          di: 'El alfil blanco defiende su peón de e5. Tú desarrollas el alfil de f8 a e7: vigila d6 y g5 y deja libre f8 para tu torre.',
          hacer: [{ flecha: ['f4', 'e5'] }],
        },
        {
          san: 'Rad1 Be6',
          di: 'Be6 saca tu último alfil. Ya tienes los dos alfiles en juego y las piezas coordinadas: una posición sólida, de las que no se rompen fácil.',
          hacer: [{ marcar: ['e6', 'e7'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'i02-e1', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_NXE4,
        objetivo: 'captura', destino: 'e5', solucion: ['f3e5'],
        enunciado: 'Ejercicio al espejo: come el peón central con tu caballo.',
        explicacion: 'Es el golpe de la Berlinesa: el caballo come el peón central (aquí e5; con negras, e4).',
        pistas: { 'pieza-no-corresponde': 'Un caballo sale de f3 y captura en L. ¿Qué peón hay a tu alcance?' },
      },
    },
    {
      tipo: 'explicacion',
      fen: FEN_MURO,
      modo: 'suelta',
      pasos: [
        { di: 'Así queda el Muro de Berlín. Parece raro, pero es muy sólido.', hacer: [] },
        { di: 'Tu rey, en e8, corre poco peligro: sin damas es difícil atacarlo.', hacer: [{ marcar: ['e8'], tipo: 'luz' }] },
        { di: 'Tienes la pareja de alfiles: cubren todo el tablero.', hacer: [{ limpiar: true }, { marcar: ['e6', 'e7'], tipo: 'sol' }] },
        { di: 'Las blancas tienen cuatro peones contra tres en ese flanco.', hacer: [{ limpiar: true }, { marcar: ['e5', 'f2', 'g2', 'h3'], tipo: 'zona' }] },
        { di: 'Tus peones de c están doblados: ese es tu punto flojo.', hacer: [{ limpiar: true }, { marcar: ['c6', 'c7'], tipo: 'x' }] },
        { di: 'Plan: cambiar con calma, usar los alfiles y esperar.', hacer: [{ reiniciar: true }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'i02-antiberlin',
      titulo: 'Anti-Berlín: 4.d3 Bc5',
      cabecera: 'Defensa Berlinesa, 4.d3 · Negras · peones centrales',
      lado: 'b',
      intro: 'Las blancas pueden evitar el cambio de damas con 4.d3. Entonces tú juegas Bc5 y Ne7: juego tranquilo, de maniobras y con tus piezas bien puestas.',
      pasos: [
        P.e4,
        P.nc6,
        {
          san: 'Bb5 Nf6',
          di: 'Igual que antes: tu caballo sale a f6 y presiona e4.',
          variantes: [{
            nombre: '¿Y si 4.O-O?',
            san: 'O-O Nxe4 d4 Nd6',
            di: 'Es el Muro de Berlín, la línea anterior. Tú comes e4 y retiras el caballo a d6.',
          }],
        },
        {
          san: 'd3 Bc5',
          di: 'd3 es una jugada tranquila: protege e4 sin abrir el centro. Tú sacas el alfil a c5 y miras a f2, el punto débil junto al rey blanco.',
          hacer: [{ flecha: ['c5', 'f2'] }],
          variantes: [{
            nombre: '¿Y si 5.Bxc6?',
            san: 'Bxc6 dxc6 Nbd2 O-O Nc4 Nd7',
            di: 'Cambian el alfil por tu caballo. Recapturas con el peón y enrocas; luego sacas el caballo a d7. Es una posición sana y sin problemas.',
          }],
        },
        {
          san: 'c3 O-O',
          di: 'c3 prepara d4. Tú enrocas: tu rey se pone a salvo y tu torre se acerca al centro. El enroque suele ir antes que cualquier plan.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'O-O d6',
          di: 'Las blancas también enrocan. Tú juegas d6: refuerzas e5 y abres la diagonal de tu alfil de c8, listo para salir a g4.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }, { flecha: ['d6', 'e5'] }],
          variantes: [{
            nombre: '¿Y si 7.Nbd2?',
            san: 'Nbd2 Ne7 d4 exd4 cxd4 Bb6 Re1',
            di: 'Con Nbd2 las blancas desarrollan el último caballo. Tú sigues con Ne7, cambias en d4 y retiras el alfil a b6: tu juego es cómodo.',
          }],
        },
        {
          san: 'Re1 Ne7',
          di: 'La torre blanca va a e1 y tú llevas el caballo a e7: de ahí puede ir a g6 para defender e5. Cada pieza tiene su casilla ideal.',
          hacer: [{ flecha: ['c6', 'e7'] }, { flecha: ['e7', 'g6'] }],
        },
        {
          san: 'd4 Bb6',
          di: 'Las blancas atacan tu alfil de c5 con d4. Lo retiras a b6, donde sigue apuntando a d4 y a f2: ¡sin perder tiempo ni material!',
          hacer: [{ flecha: ['b6', 'd4'] }],
        },
        {
          san: 'a4 a6',
          di: 'a4 prepara a5 para echar a tu alfil de b6. Con a6 le quitas a las blancas la casilla b5 y vigilas el flanco de dama.',
          hacer: [{ marcar: ['a6'], tipo: 'sol' }, { marcar: ['b5'], tipo: 'x' }],
        },
        {
          san: 'Bf1 exd4',
          di: 'El alfil blanco se retira y tú cambias en d4: abres la columna e y las diagonales de tus alfiles. Un cambio sencillo, sin riesgo.',
          hacer: [{ flecha: ['e5', 'd4'] }],
        },
        {
          san: 'cxd4 Bg4',
          di: 'Bg4 presiona el caballo de f3, que está delante de la dama blanca. Las blancas tienen que cuidar esa presión sobre su centro.',
          hacer: [{ flecha: ['g4', 'f3'] }, { marcar: ['d1'], tipo: 'zona' }],
        },
        {
          san: 'a5 Ba7',
          di: 'a5 echa a tu alfil de b6. Se va a a7, donde sigue apuntando a d4: las blancas ganan algo de espacio, pero tu juego sigue sólido.',
          hacer: [{ marcar: ['a7'], tipo: 'luz' }, { flecha: ['a7', 'd4'] }],
        },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'Las ideas de la Berlinesa',
      ejercicios: [
        {
          id: 'i02-e2', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_ND6,
          objetivo: 'llega', pieza: 'e5', destino: 'd3', solucion: ['e5d3'],
          enunciado: 'Al espejo: lleva tu caballo a d3, atacando el alfil de b4.',
          explicacion: 'Nd3 (Nd6 en la partida) retira el caballo y ataca al alfil: ¡dos ideas en una!',
          pistas: { 'no-cumple-objetivo': 'Busca la casilla desde donde el caballo mira al alfil rival.' },
        },
        {
          id: 'i02-e3', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_KXD8,
          objetivo: 'captura', destino: 'd1', solucion: ['e1d1'],
          enunciado: 'Al espejo: cambiaron damas con jaque. Recaptura con el rey.',
          explicacion: 'Kxd1 (Kxd8 en la partida): el rey recaptura y el Muro de Berlín queda armado.',
          pistas: { 'pieza-no-corresponde': 'Tu rey está justo al lado de la dama rival. ¡Cómela!' },
        },
        {
          id: 'i02-e4', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_H5,
          objetivo: 'llega', pieza: 'h2', destino: 'h4', solucion: ['h2h4'],
          enunciado: 'Tu caballo de f4 está en peligro: impide el avance g5 con un peón.',
          explicacion: 'h4 vigila g5: así el peón negro no echa a tu caballo de f4.',
          pistas: { 'no-cumple-objetivo': 'Un peón del flanco de rey puede vigilar g5. ¿Cuál es?' },
        },
      ],
    },
    // Partida modelo tomada de los PGN de la carpeta de ajedrez (solo jugadas); comentarios propios, revisada con Stockfish.
    {
      tipo: 'linea',
      modelo: true,
      id: 'i02-modelo',
      titulo: 'Partida modelo: el final de la Berlinesa a favor de las negras',
      cabecera: 'Polgar – Carlsen, 2010 · Negras',
      lado: 'b',
      intro: 'Carlsen con las negras ante Judit Polgar. Sin damas, la pareja de alfiles y un rey tranquilo hacen el trabajo.',
      pasos: [
        { san: 'e4 e5', di: 'Blancas: el peón avanza a e4 y pelea por el centro. Negras: el peón avanza a e5 y pelea por el centro.' },
        { san: 'Nf3 Nc6', di: 'Blancas: el caballo sale a f3 y ataca al peón de e5. Negras: el caballo sale a c6 y defiende al peón de e5.' },
        { san: 'Bb5 Nf6', di: 'Blancas: el alfil sale a b5: una pieza más en juego. Negras: el caballo sale a f6 y ataca al peón de e4.', hacer: [{ flecha: ['f6', 'e4'] }] },
        { san: 'O-O Nxe4', di: 'Blancas: enrocan y el rey queda a salvo. Negras: el caballo come el peón de e4.' },
        { san: 'd4 Nd6', di: 'Blancas: el peón avanza a d4 y pelea por el centro. Negras: el caballo va a d6 y ataca al alfil de b5.', hacer: [{ flecha: ['d6', 'b5'] }] },
        { san: 'Bxc6 dxc6', di: 'Blancas: el alfil come el caballo de c6 y clava al peón: no puede moverse sin dejar a su rey en jaque. Negras: el peón recupera en c6.' },
        { san: 'dxe5 Nf5', di: 'Blancas: el peón come el peón de e5 y ataca al caballo de d6. Negras: el caballo se aparta del ataque y va a f5.' },
        { san: 'Qxd8+ Kxd8', di: 'Blancas: la dama come la dama de d8, da jaque y ataca al peón. Negras: el rey recupera en d8.' },
        { san: 'Nc3 Ke8', di: 'Blancas: el caballo sale a c3: una pieza más en juego. Negras: el rey va a e8.' },
        { san: 'h3 b6', di: 'Blancas: el peón avanza a h3. Negras: el peón avanza a b6.' },
        { san: 'Rd1 Bb7', di: 'Blancas: la torre va a d1, sin peones que la tapen. Negras: el alfil sale a b7: una pieza más en juego.' },
        { san: '', resumen: true, di: 'En resumen: Se cambian las damas y el rey negro va a e8. El alfil a b7: piezas en calma.' },
        { san: 'Bf4 Rc8', di: 'Blancas: el alfil sale a f4: una pieza más en juego. Negras: la torre va a c8.' },
        { san: 'a4 Ne7', di: 'Blancas: el peón avanza a la casilla a4. Negras: el caballo va a e7. Ojo: según la computadora, las negras tenían algo mejor: el peón avanza a c5.' },
        { san: 'a5 c5', di: 'Blancas: el peón avanza a la casilla a5. Negras: el peón avanza a c5.' },
        { san: 'Nb5', di: 'Blancas: el caballo va a b5 y ataca al peón de a7. Ojo: según la computadora, las blancas tenían algo mejor: el peón come en b6.', hacer: [{ flecha: ['b5', 'a7'] }] },
        { san: '', resumen: true, di: 'En resumen: Ne7 y c5 ganan espacio y usan la diagonal. Las blancas saltan al flanco de dama.' },
        { san: 'a6 Nd6+', di: 'Negras: el peón avanza a la casilla a6 y ataca al caballo de b5. Blancas: el caballo se aparta del ataque, va a d6, da jaque y ataca a la torre.', hacer: [{ flecha: ['d6', 'c8'] }, { flecha: ['d6', 'b7'] }] },
        { san: 'cxd6 exd6', di: 'Negras: el peón come el caballo de d6. Blancas: el peón recupera en d6 y ataca al caballo de e7.', hacer: [{ flecha: ['d6', 'e7'] }] },
        { san: 'Nd5 c4', di: 'Negras: el caballo se aparta del ataque, va a d5 y ataca al alfil de f4. Blancas: el peón avanza a c4 y ataca al caballo de d5.', hacer: [{ flecha: ['c4', 'd5'] }] },
        { san: 'Nxf4 d7+', reto: true, di: '¡Jugada clave! El caballo come el alfil de f4. Al final ganas una pieza. Blancas: el peón avanza a d7, da jaque y ataca a la torre.', hacer: [{ flecha: ['d7', 'c8'] }] },
        { san: 'Kd8 Ne5', di: 'Negras: el rey se aparta del ataque, va a d8 y defiende a la torre de c8. Blancas: el caballo va a e5 y ataca al peón de f7.', hacer: [{ flecha: ['e5', 'f7'] }] },
        { san: 'Be7 axb6', di: 'Negras: el alfil sale a e7: una pieza más en juego. Blancas: el peón come el peón de b6 y amenaza dar mate.' },
        { san: 'Ne2+ Kf1', di: 'Negras: el caballo va a e2 y da jaque. Blancas: el rey se aparta del ataque, va a f1, queda una amenaza de mate y ataca al caballo de e2.', hacer: [{ flecha: ['f1', 'e2'] }] },
        { san: 'Nd4 dxc8=Q+', di: 'Negras: el caballo se aparta del ataque y va a d4. Blancas: el peón come la torre de c8, corona una dama, da jaque y ataca al alfil.', hacer: [{ flecha: ['c8', 'b7'] }] },
        { san: 'Kxc8', di: 'Negras: el rey recupera en c8.' },
        { san: '', resumen: true, di: 'En resumen: El caballo entra en d6 y las negras lo comen. El peón avanza hasta c8 y se cambia por una torre.' },
        { san: 'b4', di: 'Blancas: el peón avanza a b4. Ojo: según la computadora, las blancas tenían algo mejor: la torre va a e1.' },
        { san: 'f6 Nd3', reto: true, di: '¡Jugada clave! El peón avanza a f6 y ataca al caballo de e5. La idea es seguir así: el caballo va a c2 y ataca a la vez a la torre y al peón. Blancas: el caballo se aparta del ataque, va a d3 y defiende al peón de b4.' },
        { san: 'cxb4 c5', reto: true, di: '¡Jugada clave! El peón come el peón de b4. Es un sacrificio: al final sales ganando material. Blancas: el peón avanza a c5.' },
        { san: 'Nc6 Rac1', reto: true, di: '¡Jugada clave! El caballo va a c6 y defiende al peón de b4. Al final sales ganando material. Blancas: la torre va a c1 y defiende al peón de c5.' },
        { san: 'Rd8', di: 'Negras: la torre va a d8, sin peones que la tapen.' },
        { san: '', resumen: true, di: 'En resumen: Quedan dos alfiles negros contra torre y peón: las piezas negras mandan en el tablero.' },
        { san: 'Ke1 Rd5', di: 'Blancas: el rey va a e1. Negras: la torre va a d5.' },
        { san: 'Rc4 a5', di: 'Blancas: la torre va a c4. Negras: el peón avanza a la casilla a5 y defiende al peón de b4.' },
        { san: 'Re4 Ne5', di: 'Blancas: la torre va a e4, sin peones que la tapen. Negras: el caballo va a e5.' },
        { san: 'Ke2 Rxd3', di: 'Blancas: el rey va a e2 y defiende al caballo de d3. Negras: la torre come el caballo de d3.' },
        { san: 'Rxe5 Rxd1', di: 'Blancas: la torre come el caballo de e5 y ataca al alfil de e7. Negras: la torre come la torre de d1.' },
        { san: 'Rxe7 Rd7', di: 'Blancas: la torre come el alfil de e7 y ataca al peón de g7. Negras: la torre se aparta del ataque, va a d7 y ataca a la torre de e7.', hacer: [{ flecha: ['d7', 'e7'] }] },
        { san: 'Re8+ Rd8', di: 'Blancas: la torre se aparta del ataque, va a e8 y da jaque. Negras: la torre va a d8 y ataca a la torre de e8.', hacer: [{ flecha: ['d8', 'e8'] }] },
        { san: 'Re7 b3', di: 'Blancas: la torre se aparta del ataque, va a e7 y ataca al peón de g7. Negras: el peón avanza a b3.' },
        { san: '', resumen: true, di: 'En resumen: El rey negro está a salvo y el peón b avanza hasta b3. Ese peón pasado decide.' },
      ],
    },
    { tipo: 'premio', texto: '¡Ya dominas la Berlinesa! Damas fuera, rey seguro y dos alfiles al ataque.' },
  ],
};
