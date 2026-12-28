// Apertura básica 13: Ruy López (blancas). 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 d6 8.c3 O-O 9.h3 Re8 10.d4 Bb7
// Estilo: peones centrales. Una sola línea principal con cuatro variantes: Berlinesa (3…Nf6), Cambio (4.Bxc6), Abierta (5…Nxe4) y Marshall (7…O-O).
// Fuentes PGN de Eric (solo jugadas, los comentarios son de Capi): cursos "Short & Sweet: Logozar's 1.e4 repertoire" (línea principal hasta 13…Nbd7,
// aquí recortada en 10…Bb7), "Short & Sweet: The Ruy Lopez" y "GermanMC - Ruy Lopez - Masterclass Edition" (Abierta, Berlinesa),
// "Psilohead - Ruy Lopez common lines" (Cambio 4.Bxc6 dxc6 5.O-O Qd6 6.b3 Ne7 7.d3 f6) y "Short and Sweet: Jan Gustafsson's 1. e4 e5" (Marshall).
// Cada jugada de la línea y de las variantes se buscó con tools/explorar-apertura.mjs.
// Stockfish (prof. 16): la línea principal termina en +0,40 para las blancas (ventaja mínima normal); la variante del Cambio en -0,30 y la Abierta en +0,32,
// es decir, posiciones parejas. Por eso el texto no afirma que nadie "gana": solo dice que las posiciones son sanas para ambos bandos.
// Recorte: la línea principal sigue en las fuentes hasta 13.Nf1; aquí se corta en la jugada 10 para no pasar de 10 jugadas por bando.

const FEN_ANTES_BA4 = 'r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4';
const FEN_ANTES_C3 = 'r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1 w kq - 0 8';

export default {
  id: 'a13',
  numero: 13,
  titulo: 'Ruy López',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Ruy López',
      texto: 'La apertura española: tu alfil presiona al caballo que defiende e5 y el juego es de paciencia. Con blancas.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a13-principal',
      titulo: 'Ruy López: la línea principal',
      cabecera: 'Ruy López · Variante cerrada · con blancas · peones centrales',
      lado: 'w',
      intro: 'La Ruy López sale de 1.e4 e5. Tu alfil ataca al caballo de c6, que defiende el peón de e5. No es un ataque rápido: es un plan largo y firme. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 e5 Nf3',
          di: 'Abres con e4 y las negras contestan e5. Tu caballo sale a f3 y ataca el peón de e5: sacas una pieza y presionas al mismo tiempo.',
          hacer: [{ marcar: ['e4', 'e5'], tipo: 'zona' }, { flecha: ['f3', 'e5'] }],
        },
        {
          san: 'Nc6 Bb5',
          di: 'El caballo negro defiende e5. Tu alfil sale a b5 y presiona a ese caballo defensor. Así nace la Ruy López, la apertura española.',
          hacer: [{ flecha: ['b5', 'c6'] }, { marcar: ['e5'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: '¿Y si 3…Nf6? (Berlinesa)',
              san: 'Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8',
              di: 'Es la Defensa Berlinesa: se cambian las damas muy pronto y el rey negro se queda en el centro. Es muy sólida y tiene su propia lección.',
            },
          ],
        },
        {
          san: 'a6',
          di: 'Con a6 las negras le preguntan al alfil qué piensa hacer: ¿cambia o se retira? Tú puedes hacer cualquiera de las dos cosas.',
          hacer: [{ flecha: ['a6', 'b5'] }],
          variantes: [
            {
              nombre: '¿Y si 4.Bxc6? (Cambio)',
              san: 'Bxc6 dxc6 O-O Qd6 b3 Ne7 d3 f6',
              di: 'Cambias el alfil por el caballo y las negras quedan con peones doblados en la columna c. Es una idea tranquila, con juego parejo para ambos.',
            },
          ],
        },
        {
          san: 'Ba4 Nf6 O-O',
          di: 'Te retiras a a4 y sigues presionando. Las negras atacan e4 con Nf6; tú enrocas: rey a salvo y torre libre. Primero la seguridad, después el ataque.',
          hacer: [{ marcar: ['g1', 'f1'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '¿Y si 5…Nxe4? (Abierta)',
              san: 'Nxe4 d4 b5 Bb3 d5 dxe5 Be6',
              di: 'Las negras se comen e4 y el juego se abre: piezas por todas partes y mucha acción. Es la Ruy López abierta, con su propia lección.',
            },
          ],
        },
        {
          san: 'Be7 Re1',
          di: 'Las negras preparan su enroque con Be7. Tu torre se va a e1: defiende el peón de e4 y apunta al centro, donde pasará lo importante.',
          hacer: [{ flecha: ['e1', 'e4'] }],
        },
        {
          san: 'b5 Bb3',
          di: 'b5 echa al alfil de a4. Lo llevas a b3: sigue apuntando a f7 por la diagonal y está fuera de peligro. Es una retirada, no una derrota.',
          hacer: [{ flecha: ['b3', 'f7'] }],
          variantes: [
            {
              nombre: '¿Y si 7…O-O? (Marshall)',
              san: 'O-O c3 d5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6',
              di: 'Las negras ofrecen un peón a cambio de ataque. Se llama gambito Marshall, y tiene su propia lección en la zona avanzada.',
            },
          ],
        },
        {
          san: 'd6 c3',
          di: 'Con d6 las negras refuerzan e5. Tú juegas c3: prepara d4, para tener dos peones en el centro, y le da al alfil una casilla de huida, c2.',
          hacer: [{ marcar: ['c3', 'e4'], tipo: 'sol' }, { flecha: ['c3', 'd4'] }],
        },
        {
          san: 'O-O h3',
          di: 'Las negras enrocan. h3 es una jugada de prevención: le quita la casilla g4 al alfil negro para que no clave tu caballo de f3.',
          hacer: [{ marcar: ['g4'], tipo: 'x' }],
        },
        {
          san: 'Re8 d4',
          di: 'La torre negra apoya e5 desde e8. Tú avanzas d4 y plantas dos peones juntos en el centro, e4 y d4: ya tienes lo que buscabas.',
          hacer: [{ marcar: ['d4', 'e4'], tipo: 'zona' }],
        },
        {
          san: 'Bb7',
          di: 'El alfil negro sale a b7 y mira hacia e4. Las dos partes tienen sus piezas listas: ahora vienen las maniobras con paciencia, sin prisa.',
          hacer: [{ flecha: ['b7', 'e4'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a13-e1', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_BA4,
        objetivo: 'llega', pieza: 'b5', destino: 'a4', solucion: ['b5a4'],
        enunciado: 'Las negras jugaron a6 y le preguntan a tu alfil qué hará. Retíralo a a4.',
        explicacion: 'Ba4 mantiene la presión sobre el caballo de c6 y el alfil sigue a salvo.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el alfil de b5, el que presiona al caballo.',
          'no-cumple-objetivo': 'El alfil retrocede un paso por la diagonal, hasta la casilla a4.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a13-e2', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_C3,
        objetivo: 'llega', pieza: 'c2', destino: 'c3', solucion: ['c2c3'],
        enunciado: 'Prepara d4 y dale una casilla de huida a tu alfil: avanza un paso el peón de c.',
        explicacion: 'c3 prepara d4 y deja c2 libre para el alfil.',
        pistas: {
          'pieza-no-corresponde': 'Usa el peón de la columna c, junto a tu dama.',
          'no-cumple-objetivo': 'El peón de c2 avanza un solo paso.',
        },
      },
    },
    {
      tipo: 'explicacion',
      fen: 'r2qr1k1/1bp1bppp/p1np1n2/1p2p3/3PP3/1BP2N1P/PP3PP1/RNBQR1K1 w - - 1 11',
      modo: 'suelta',
      pasos: [
        { di: 'Ya salió la apertura. ¿Y ahora qué? Estos son los planes del medio juego.', hacer: [] },
        { di: 'Sostén el centro con d4 y decide si avanzas d5 para ganar espacio.', hacer: [{ limpiar: true }, { flecha: ['d4', 'd5'] }] },
        { di: 'Lleva el caballo de b1 por d2 y f1 hacia g3 o e3, cerca del rey negro.', hacer: [{ limpiar: true }, { flecha: ['b1', 'd2'] }, { marcar: ['g3'], tipo: 'zona' }] },
        { di: 'Si el centro queda cerrado, la torre puede subir a la tercera fila y atacar.', hacer: [{ limpiar: true }, { marcar: ['a3'], tipo: 'zona' }, { marcar: ['g3'], tipo: 'zona' }] },
        { di: 'Las negras buscan c5 y presionar e4 con alfil y torre. Cuida ese peón.', hacer: [{ limpiar: true }, { flecha: ['c7', 'c5'] }, { marcar: ['e4'], tipo: 'zona' }] },
      ],
    },
    // Partida modelo tomada de los PGN de la carpeta de ajedrez (solo jugadas); comentarios propios, revisada con Stockfish.
    {
      tipo: 'linea',
      modelo: true,
      id: 'a13-modelo',
      titulo: 'Partida modelo: el caballo de rey va al ataque',
      cabecera: 'Anand – Adams, 2005 · Blancas',
      lado: 'w',
      intro: 'Anand con las blancas. Verás el plan de la Ruy López: ganar centro con d4 y d5, y llevar las piezas al flanco del rey.',
      pasos: [
        { san: 'e4 e5', di: 'Blancas: el peón avanza a e4 y pelea por el centro. Negras: el peón avanza a e5 y pelea por el centro.' },
        { san: 'Nf3 Nc6', di: 'Blancas: el caballo sale a f3 y ataca al peón de e5. Negras: el caballo sale a c6 y defiende al peón de e5.' },
        { san: 'Bb5 a6', di: 'Blancas: el alfil sale a b5: una pieza más en juego. Negras: el peón avanza a la casilla a6 y ataca al alfil de b5.', hacer: [{ flecha: ['a6', 'b5'] }] },
        { san: 'Ba4 Nf6', di: 'Blancas: el alfil se aparta del ataque y va a la casilla a4. Negras: el caballo sale a f6 y ataca al peón de e4.', hacer: [{ flecha: ['f6', 'e4'] }] },
        { san: 'O-O Be7', di: 'Blancas: enrocan y el rey queda a salvo. Negras: el alfil sale a e7: una pieza más en juego.' },
        { san: 'Re1 b5', di: 'Blancas: la torre va a e1 y defiende al peón de e4. Negras: el peón avanza a b5 y ataca al alfil de a4.', hacer: [{ flecha: ['b5', 'a4'] }] },
        { san: 'Bb3 d6', di: 'Blancas: el alfil se aparta del ataque y va a b3. Negras: el peón avanza a d6 y defiende al peón de e5.' },
        { san: 'c3 O-O', di: 'Blancas: el peón avanza a c3. Negras: enrocan y el rey queda a salvo.' },
        { san: 'h3 Bb7', di: 'Blancas: el peón avanza a h3. Negras: el alfil sale a b7: una pieza más en juego.' },
        { san: 'd4 Re8', di: 'Blancas: el peón avanza a d4 y pelea por el centro. Negras: la torre va a e8.' },
        { san: 'Nbd2 Bf8', di: 'Blancas: el caballo sale a d2 y defiende al peón de e4. Negras: el alfil va a f8.' },
        { san: 'a4 h6', di: 'a4 ataca los peones negros del flanco de dama. Es la línea más aguda, la que pusieron de moda Karpov y Kasparov.' },
        { san: 'Bc2 exd4', di: 'Blancas: el alfil va a c2 y defiende al peón de e4. Negras: el peón come el peón de d4.' },
        { san: 'cxd4 Nb4', di: 'Blancas: el peón recupera en d4. Negras: el caballo va a b4.' },
        { san: '', resumen: true, di: 'En resumen: Las blancas preparan a4 y Bc2. Las negras cambian en d4 y saltan con el caballo a b4.' },
        { san: 'Bb1 c5', di: 'Blancas: el alfil va a b1. Negras: el peón avanza a c5.' },
        { san: 'd5 Nd7', di: 'Blancas: el peón avanza a d5 y pelea por el centro. Negras: el caballo va a d7.' },
        { san: 'Ra3 c4', di: 'La torre va a a3 con un plan: pasar después a g3 y sumarse al ataque. Los dos alfiles blancos ya apuntan al rey negro.' },
        { san: 'axb5 axb5', di: 'Blancas: el peón come el peón de b5. Negras: el peón recupera en b5.' },
        { san: '', resumen: true, di: 'En resumen: d5 gana espacio y axb5 abre la columna a. La torre sube por a3.' },
        { san: 'Nd4 Qb6', di: 'La dama negra tiene que ir a defender el peón de b5, y así el rey negro se queda con un defensor menos.', hacer: [{ flecha: ['b6', 'd4'] }] },
        { san: 'Nf5 Ne5', di: 'Blancas: el caballo se aparta del ataque y va a f5. Negras: el caballo va a e5 y defiende al peón de c4.' },
        { san: 'Rg3 g6', di: 'Blancas: la torre va a g3 y clava al peón: no puede moverse sin dejar a su rey en jaque. Negras: el peón avanza a g6 y ataca al caballo de f5.', hacer: [{ flecha: ['g6', 'f5'] }] },
        { san: 'Nf3', di: 'Blancas: el caballo va a f3.' },
        { san: '', resumen: true, di: 'En resumen: El caballo entra en f5 y la torre pasa a g3. La torre de a3 ahora ataca al rey.' },
        { san: 'Ned3 Qd2', di: 'Negras: el caballo va a d3 y ataca a la torre de e1. Blancas: la dama va a d2 y defiende al peón de b2.' },
        { san: 'Bxd5', di: 'Negras: el alfil come el peón de d5. Ojo: según la computadora, las negras tenían algo mejor: el caballo come en e1.' },
        { san: 'Nxh6+ Bxh6', reto: true, di: '¡Jugada clave! El caballo come el peón de h6 y da jaque. Las otras jugadas eran mucho peores. Negras: el alfil recupera en h6 y ataca a la dama de d2.', hacer: [{ flecha: ['h6', 'd2'] }] },
        { san: 'Qxh6 Qxf2+', di: 'La dama toma en h6 y ahora los sacrificios en g6 serán mortales: queda el material justo para un ataque imparable.', hacer: [{ flecha: ['f2', 'g3'] }] },
        { san: 'Kh2 Nxe1', di: 'Blancas: el rey se aparta del ataque, va a h2 y defiende a la torre de g3. Negras: el caballo come la torre de e1.' },
        { san: '', resumen: true, di: 'En resumen: Las blancas sacrifican en h6 y la dama entra hasta el rey negro.' },
        { san: 'Nh4 Ned3', reto: true, di: '¡Jugada clave! El caballo va a h4 para sacrificarse en g6. Aunque las negras tienen más material, ya no pueden defenderse.' },
        { san: 'Nxg6 Qxg3+', reto: true, di: '¡Jugada clave! El caballo come el peón de g6 y amenaza dar mate. Es un sacrificio: El rival tiene que defenderse del mate. Negras: la dama come la torre de g3 y da jaque.' },
        { san: 'Kxg3 fxg6', di: 'Blancas: el rey recupera en g3 y queda una amenaza de mate. Negras: el peón come el caballo de g6.' },
        { san: 'Qxg6+ Kf8', di: 'Blancas: la dama recupera en g6, da jaque y ataca al peón. Negras: el rey se aparta del ataque, va a f8 y defiende a la torre de e8.' },
        { san: 'Qf6+ Kg8', di: 'Blancas: la dama va a f6, da jaque y ataca al peón. Negras: el rey se aparta del ataque y va a g8.' },
        { san: 'Bh6', di: 'Blancas: el alfil sale a h6 y amenaza dar mate.' },
        { san: '', resumen: true, di: 'En resumen: Caen los peones de g y f. Con el alfil en h6 y la dama cerca, las negras no se salvan.' },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la Ruy López! Presiona al caballo, enroca y arma tu centro con calma.' },
  ],
};
