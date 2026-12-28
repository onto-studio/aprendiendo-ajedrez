// Apertura básica 15: Sistema Colle con blancas. 1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.c3 Nc6 6.Nbd2 Bd6 7.O-O O-O 8.Qe2 b6 9.e4 dxe4 10.Nxe4 Bb7
// Fuentes PGN (cursos de Eric): "Starting Out - The Colle" (Palliser) para la línea principal (8.Qe2 b6 9.e4 dxe4 10.Nxe4 Bb7), 8…Nd7 y 6…c4 (partida Colle - Delvaux);
// "The Colle: Move by Move" (Lakdawala) para 8.dxc5 Bxc5 9.b4 Bd6 10.Bb2 e5 11.e4. Cada jugada se buscó con tools/explorar-apertura.mjs.
// Comprobado con Stockfish (prof. 18, una línea): tras 8…b6 la mejor jugada blanca es 9.e4 (+1,1); al final de la línea principal las blancas quedan mucho mejor (+3,0, prof. 20);
// 6…c4 7.Bc2 Be7 8.O-O b5 9.e4 dxe4 10.Nxe4 O-O deja a las blancas algo mejor (+1,0); 8.dxc5 línea (0,2) y 8…Nd7 (0,1) quedan parejas.
// No se repiten las trampas de x09 (regalo griego en h7, 8.dxc5 Bxc5 9.e4). Estilo: peones centrales. Las explicaciones de Capi son originales (CC BY 4.0).

const FEN_ANTES_BD3 = 'rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq - 0 4'; // tras 3…e6
const FEN_ANTES_E4 = 'r1bq1rk1/p4ppp/1pnbpn2/2pp4/3P4/2PBPN2/PP1NQPPP/R1B2RK1 w - - 0 9'; // tras 8…b6

export default {
  id: 'a15',
  numero: 15,
  titulo: 'Sistema Colle',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Sistema Colle',
      texto: 'Primero armas tu centro con calma y, cuando todo está listo, lanzas el golpe: e4. Un plan tranquilo con un final explosivo.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a15-colle',
      titulo: 'Sistema Colle',
      cabecera: 'Sistema Colle · con blancas · peones centrales',
      lado: 'w',
      intro: 'El Colle es un sistema de paciencia: peones en d4, e3 y c3, alfil en d3 y caballos en f3 y d2. Cuando todo está en su sitio, rompes el centro con e4. Llevas las blancas. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'd4 d5',
          di: 'Las blancas abren con el peón de dama y las negras contestan igual. Los dos bandos pelean por el centro del tablero.',
          hacer: [{ marcar: ['d4', 'd5'], tipo: 'zona' }],
        },
        {
          san: 'Nf3 Nf6',
          di: 'Cada bando saca un caballo. El tuyo vigila e5 y protege a d4. Los caballos salen primero porque son piezas que necesitan casillas del centro.',
          hacer: [{ flecha: ['f3', 'e5'] }],
        },
        {
          san: 'e3 e6',
          di: 'e3 protege a d4 y abre el camino al alfil de f1. Las negras también cierran su centro con e6. Es un juego tranquilo y sólido.',
          hacer: [{ marcar: ['e3'], tipo: 'sol' }],
        },
        {
          san: 'Bd3 c5',
          di: 'El alfil sale a d3 y apunta hacia el rey negro, escondido detrás de tus peones. Las negras atacan a d4 con c5.',
          hacer: [{ flecha: ['d3', 'h7'] }, { flecha: ['c5', 'd4'] }],
        },
        {
          san: 'c3 Nc6',
          di: 'c3 defiende a d4 con un peón: tu centro queda firme. Las negras presionan otra vez a d4 con el caballo de c6.',
          hacer: [{ marcar: ['c3', 'd4'], tipo: 'zona' }],
        },
        {
          san: 'Nbd2',
          di: 'El caballo de b1 sale a d2. Desde ahí apoya el golpe de e4 que viene y no estorba a la dama ni al alfil.',
          hacer: [{ flecha: ['b1', 'd2'] }],
          variantes: [
            {
              nombre: '6…c4: ganar espacio',
              san: 'c4 Bc2 Be7 O-O b5 e4 dxe4 Nxe4 O-O',
              di: 'Las negras empujan c4 y echan al alfil de d3. Tú lo retiras a c2, enrocas y, igual que siempre, rompes con e4. Las blancas quedan algo mejor.',
            },
          ],
        },
        {
          san: 'Bd6 O-O',
          di: 'Bd6 apunta a tu rey. Tú enrocas: el rey se pone a salvo y la torre de h1 se acerca al centro. Primero seguridad, después ataque.',
          hacer: [{ marcar: ['g1', 'f1'], tipo: 'luz' }],
        },
        {
          san: 'O-O',
          di: 'Las negras también enrocan. Los dos reyes están a salvo y empieza la parte importante: ¿cuándo lanzas e4? Primero hay que preparar el golpe.',
          hacer: [{ marcar: ['g8'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '8.dxc5: otro plan',
              san: 'dxc5 Bxc5 b4 Bd6 Bb2 e5 e4',
              di: 'Si cambias en c5, las negras recapturan con el alfil. Tú ganas espacio con b4, sacas el alfil a b2 y también juegas e4. La posición queda pareja.',
            },
          ],
        },
        {
          san: 'Qe2',
          di: 'La dama sube a e2: protege a e4 antes de que lo juegues y deja libre a la torre de f1. Es el último ajuste antes del golpe.',
          hacer: [{ marcar: ['e2'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '8…Nd7: caballo a la defensa',
              san: 'Nd7 e4 cxd4 cxd4 Nb4 Bb1 b6',
              di: 'Con Nd7 las negras preparan ideas en el centro. Tú juegas e4 igual, el alfil retrocede a b1 y la partida queda pareja y llena de juego.',
            },
          ],
        },
        {
          san: 'b6 e4',
          di: 'Las negras preparan el alfil en b7. Pero ya es la hora: e4 es el gran golpe del Colle. Atacas a d5, abres líneas y despiertas a todas tus piezas.',
          hacer: [{ flecha: ['e3', 'e4'] }, { marcar: ['d5'], tipo: 'x' }],
        },
        {
          san: 'dxe4 Nxe4',
          di: 'Las negras se comen el peón y tú recapturas con el caballo. Ahora tu caballo está en el centro, muy activo, y apunta a f6 y a c5.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }, { flecha: ['e4', 'f6'] }],
        },
        {
          san: 'Bb7',
          di: 'Las negras desarrollan el alfil, pero no ven el peligro: tu caballo puede cambiarse en f6 y debilitar su rey. Stockfish da una ventaja clara a las blancas.',
          hacer: [{ marcar: ['f6'], tipo: 'objetivo' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a15-e1', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_BD3,
        objetivo: 'llega', pieza: 'f1', destino: 'd3', solucion: ['f1d3'],
        enunciado: 'Con e3 ya jugado, saca el alfil de rey a su casilla del Colle: d3.',
        explicacion: 'Bd3 apunta al rey negro y deja a tu rey listo para enrocar.',
        pistas: {
          'pieza-no-corresponde': 'Usa el alfil de casillas blancas que está en f1.',
          'no-cumple-objetivo': 'El alfil se mueve en diagonal, dos casillas, hasta d3.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a15-e2', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_E4,
        objetivo: 'llega', pieza: 'e3', destino: 'e4', solucion: ['e3e4'],
        enunciado: 'Todo está listo: lanza el golpe central del Colle con el peón de e.',
        explicacion: 'e4 abre el centro: ataca a d5 y libera a tus piezas.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el peón de la columna e, el que protege a d4.',
          'no-cumple-objetivo': 'El peón avanza una casilla, de e3 a e4.',
        },
      },
    },
    {
      tipo: 'explicacion',
      fen: 'r2q1rk1/pb3ppp/1pnbpn2/2p5/3PN3/2PB1N2/PP2QPPP/R1B2RK1 w - - 1 11',
      modo: 'suelta',
      pasos: [
        { di: 'Ya salió la apertura. ¿Y ahora qué? Estos son los planes del medio juego.', hacer: [] },
        { di: 'Tu caballo de e4 está en el centro: llévalo a g3 o cambia en f6 cuando convenga.', hacer: [{ limpiar: true }, { flecha: ['e4', 'g3'] }] },
        { di: 'Tu alfil de d3 apunta a h7: junta dama y caballo cerca del rey negro.', hacer: [{ limpiar: true }, { flecha: ['d3', 'h7'] }] },
        { di: 'El peón de d4 es tu ancla. Apóyalo si las negras lo presionan con c5.', hacer: [{ limpiar: true }, { flecha: ['c5', 'd4'] }] },
        { di: 'Las negras miran a e4 y g2 con su alfil de b7. No dejes piezas sueltas.', hacer: [{ limpiar: true }, { flecha: ['b7', 'e4'] }] },
      ],
    },
    // Partida modelo tomada de los PGN de la carpeta de ajedrez (solo jugadas); comentarios propios, revisada con Stockfish.
    {
      tipo: 'linea',
      modelo: true,
      id: 'a15-modelo',
      titulo: 'Partida modelo: peones colgantes y caballo en e5',
      cabecera: 'Zukertort – Blackburne, 1883 · Blancas',
      lado: 'w',
      intro: 'Zukertort gana a Blackburne en una partida de 1883. Mira el plan: caballo en e5, peones centrales y el peón que se vuelve pasado.',
      pasos: [
        { san: 'd4 d5', di: 'Blancas: el peón avanza a d4 y pelea por el centro. Negras: el peón avanza a d5 y pelea por el centro.' },
        { san: 'Nf3 Nf6', di: 'Blancas: el caballo sale a f3: una pieza más en juego. Negras: el caballo sale a f6: una pieza más en juego.' },
        { san: 'e3 e6', di: 'Blancas: el peón avanza a e3. Negras: el peón avanza a e6.' },
        { san: 'Bd3 c5', di: 'Blancas: el alfil sale a d3: una pieza más en juego. Negras: el peón avanza a c5.' },
        { san: 'b3 Be7', di: 'Blancas: el peón avanza a b3. Negras: el alfil sale a e7: una pieza más en juego.' },
        { san: 'O-O O-O', di: 'Blancas: enrocan y el rey queda a salvo. Negras: enrocan, el rey queda a salvo y defiende al peón de h7.' },
        { san: 'Bb2 Nc6', di: 'Blancas: el alfil sale a b2 y defiende al peón de d4. Negras: el caballo sale a c6: una pieza más en juego.' },
        { san: 'Nbd2 cxd4', di: 'Blancas: el caballo sale a d2: una pieza más en juego. Negras: el peón come el peón de d4.' },
        { san: 'exd4 b6', di: 'Blancas: el peón recupera en d4. Negras: el peón avanza a b6.' },
        { san: 'c4 Ba6', di: 'Blancas: el peón avanza a c4. Negras: el alfil sale a la casilla a6: una pieza más en juego.' },
        { san: '', resumen: true, di: 'En resumen: Las blancas ponen b3 y Bb2 y las negras cambian en d4. El alfil de b2 mira a la diagonal larga.' },
        { san: 'Re1 Rc8', di: 'Blancas: la torre va a e1, sin peones que la tapen. Negras: la torre va a c8, sin peones que la tapen.' },
        { san: 'Rc1 Na5', di: 'Blancas: la torre va a c1 y defiende al peón de c4. Negras: el caballo va a la casilla a5.' },
        { san: 'Ne5 Bb4', di: 'Las blancas preparan el avance c5: quieren crear un peón pasado y potente en el flanco de dama.' },
        { san: 'c5 Bxd3', di: 'c5 crea un peón pasado fuerte. Y las piezas blancas están bien puestas para frenar los peones negros del centro.' },
        { san: 'Nxd3 Bxd2', di: 'Blancas: el caballo recupera en d3 y ataca al alfil de b4. Negras: el alfil come el caballo de d2 y ataca a la vez a las dos torres.', hacer: [{ flecha: ['d2', 'e1'] }, { flecha: ['d2', 'c1'] }] },
        { san: 'Qxd2 Ne4', di: 'Blancas: la dama recupera en d2. Negras: el caballo va a e4 y ataca a la dama de d2.', hacer: [{ flecha: ['e4', 'd2'] }] },
        { san: '', resumen: true, di: 'En resumen: c4 y Ne5 ganan espacio. Con c5 las blancas plantan un peón que molesta a las negras.' },
        { san: 'Qe3 Re8', di: 'Blancas: la dama se aparta del ataque y va a e3. Negras: la torre va a e8.' },
        { san: 'f3 Nf6', di: 'Blancas: el peón avanza a f3 y ataca al caballo de e4. Negras: el caballo se aparta del ataque y va a f6.' },
        { san: 'Rc2 Nd7', di: 'Las blancas avanzan despacio, mejorando cada pieza. Las negras tienen poco contrajuego, así que no hace falta correr.' },
        { san: 'Rec1 bxc5', di: 'Blancas: la torre va a c1. Negras: el peón come el peón de c5.' },
        { san: 'dxc5 Nb8', di: 'Blancas: el peón recupera en c5. Negras: el caballo va a b8.' },
        { san: 'Ne5 f6', di: 'Blancas: el caballo va a e5. Negras: el peón avanza a f6 y ataca al caballo de e5.', hacer: [{ flecha: ['f6', 'e5'] }] },
        { san: 'c6', di: '¡El peón de c6 es un monstruo! Tan cerca de coronar, ata a las piezas negras y ya da ventaja clara.' },
        { san: '', resumen: true, di: 'En resumen: Las torres van a la columna c, f3 echa al caballo y c6 avanza hasta el fondo.' },
        { san: 'Rc7 Qd2', di: 'Negras: la torre va a c7 y defiende al peón de a7. Blancas: la dama va a d2 y ataca al caballo de a5. Ojo: según la computadora, las blancas tenían algo mejor: la dama va a e1. Ojo: según la computadora, las negras tenían algo mejor: el peón avanza a d4.', hacer: [{ flecha: ['d2', 'a5'] }] },
        { san: 'fxe5', di: 'Negras: el peón come el caballo de e5. Ojo: según la computadora, las negras tenían algo mejor: el caballo va a c4.' },
        { san: 'Qxa5 Qc8', reto: true, di: '¡Jugada clave! La dama come el caballo de a5. Al final ganas una pieza. Negras: la dama va a c8.' },
        { san: 'Bxe5 Rf7', di: 'Blancas: el alfil come el peón de e5 y ataca a la torre de c7. Negras: la torre va a f7, sin peones que la tapen.' },
        { san: 'Bxb8 Qxb8', di: 'Blancas: el alfil come el caballo de b8. Negras: la dama recupera en b8.' },
        { san: 'c7 Qc8', reto: true, di: '¡Jugada clave! El peón avanza a c7 y ataca a la dama de b8. Al final sales ganando material. Negras: la dama se aparta del ataque y va a c8.' },
        { san: '', resumen: true, di: 'En resumen: El caballo se entrega en e5 y las blancas recuperan material: el alfil llega a b8 y el peón a c7.' },
        { san: 'Qxa7 e5', di: 'Blancas: la dama come el peón de a7. Negras: el peón avanza a e5 y pelea por el centro.' },
        { san: 'Rc5 e4', di: 'Blancas: la torre va a c5 y ataca al peón de d5. Negras: el peón avanza a e4 y pelea por el centro.' },
        { san: 'Rb5 Rff8', di: 'Para convertir la ventaja en victoria, a las blancas les conviene cambiar piezas grandes.' },
        { san: 'Rb8 Qd7', di: 'Blancas: la torre va a b8 y ataca a la dama de c8. Negras: la dama se aparta del ataque y va a d7.' },
        { san: 'Rxe8 Rxe8', di: 'Blancas: la torre come la torre de e8 y clava a la torre: no puede moverse sin dejar a su rey en jaque. Negras: la torre recupera en e8.' },
        { san: 'Qa4 Qxa4', di: 'Blancas: la dama va a la casilla a4 y ataca a la dama de d7. Negras: la dama come la dama de a4 y ataca al peón de a2.', hacer: [{ flecha: ['a4', 'a2'] }] },
        { san: 'bxa4 Rc8', di: 'Blancas: el peón recupera en a4. Negras: la torre va a c8, sin peones que la tapen.' },
        { san: 'fxe4 dxe4', di: 'Blancas: el peón come el peón de e4 y ataca al peón de d5. Negras: el peón recupera en e4.' },
        { san: 'Kf2 Kf7', di: 'Blancas: el rey va a f2. Negras: el rey va a f7.' },
        { san: 'Ke3 Ke6', di: 'Blancas: el rey va a e3 y ataca al peón de e4. Negras: el rey va a e6.' },
        { san: 'Kxe4 g6', reto: true, di: '¡Jugada clave! El rey come el peón de e4. Al final sales ganando material. Negras: el peón avanza a g6.' },
        { san: 'Rc6+ Kd7', di: 'Blancas: la torre va a c6 y da jaque. Negras: el rey se aparta del ataque, va a d7 y ataca a la torre de c6.', hacer: [{ flecha: ['d7', 'c6'] }] },
        { san: 'Kd5', reto: true, di: '¡Jugada clave! El rey va a d5 y defiende a la torre de c6. Al final ganas una pieza.' },
        { san: '', resumen: true, di: 'En resumen: El peón c ata a las negras. En el final las blancas tienen torres activas y el rey entra: ganan.' },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces el Sistema Colle! Peones en d4, e3 y c3, alfil en d3, caballos en f3 y d2, y cuando todo esté listo, e4.' },
  ],
};
