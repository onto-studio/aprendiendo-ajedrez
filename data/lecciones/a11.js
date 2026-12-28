// Apertura básica 11: Ataque Índico de Rey con blancas. 1.Nf3 d5 2.g3 Nf6 3.Bg2 e6 4.O-O Be7 5.d3 O-O 6.Nbd2 c5 7.e4 Nc6 8.Re1 b5 9.e5 Nd7 10.Nf1 a5
// Fuentes PGN (cursos de Eric): "Lifetime Repertoires: King's Indian Attack" (Plichta), "Starting Out: The King's Indian Attack" (Emms) y "The King's Indian Attack - Move by Move" (McDonald).
// Cada jugada (línea principal y variantes) se buscó con tools/explorar-apertura.mjs; 10.Nf1 a5 aparece en 18 líneas y 10...Qc7 en 8.
// Comprobado con Stockfish (prof. 18): tras 3.Bg2 el fianchetto es la mejor jugada (+0,17); la posición tras 6...c5 es pareja (0,00) y 7.e4 la mantiene así (-0,04).
// Estilo: fianchetto (alfil en g2). Las explicaciones de Capi son originales (CC BY 4.0).

export default {
  id: 'a11',
  numero: 11,
  titulo: 'Ataque Índico de Rey',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Ataque Índico de Rey',
      texto: 'Un sistema flexible: alfil en g2, peones en d3 y e4, y a jugar contra cualquier respuesta.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a11-kia',
      titulo: 'Ataque Índico de Rey: línea principal',
      cabecera: 'Ataque Índico de Rey · Contra ...e6 y ...c5 · con blancas · fianchetto',
      lado: 'w',
      intro: 'El Ataque Índico de Rey es un sistema flexible: casi siempre juegas alfil a g2, enroque y peones en d3 y e4, sin importar qué haga el rival. Llevas las blancas. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'Nf3 d5',
          di: 'El caballo sale a f3 y las negras toman el centro con d5. Aquí las blancas no pelean el centro de inmediato: lo preparan con calma.',
          hacer: [{ marcar: ['f3'], tipo: 'sol' }],
        },
        {
          san: 'g3',
          di: 'g3 prepara el fianchetto: el alfil se pone en g2, en la esquina y detrás del peón, y vigila una diagonal larga del tablero.',
          hacer: [{ flecha: ['f1', 'g2'] }, { marcar: ['g3'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '2…c5: el mismo plan',
              san: 'c5 Bg2 Nc6 O-O Nf6 d3 e6 Nbd2 Be7 e4 O-O Re1 Qc7',
              di: 'Si las negras juegan c5 enseguida, tú sigues igual: alfil a g2, enroque, d3, Nbd2 y e4. Casi no cambias nada de tu plan.',
            },
            {
              nombre: '2…g6: fianchetto contra fianchetto',
              san: 'g6 Bg2 Bg7 O-O e5 d3 Nc6 Nc3 Nge7 e4 d4 Ne2 O-O c3',
              di: 'Las negras también ponen su alfil en la esquina. Tú sigues con Bg2, O-O, d3 y e4. Si empujan d4, retiras el caballo a e2 y refuerzas con c3.',
            },
            {
              nombre: '2…Bg4: cambio en f3',
              san: 'Bg4 Bg2 Nd7 h3 Bxf3 Bxf3 Ngf6 d3 c6 Nd2',
              di: 'Si las negras sacan el alfil a g4, h3 lo obliga a decidir. Si cambia en f3, recapturas con el alfil y conservas la pareja de alfiles.',
            },
          ],
        },
        {
          san: 'Nf6 Bg2',
          di: 'Las negras sacan su caballo. Tu alfil ya está en g2: desde ahí vigilará la diagonal larga y cuidará a tu rey después del enroque.',
          hacer: [{ marcar: ['g2'], tipo: 'sol' }],
        },
        {
          san: 'e6 O-O',
          di: 'Las negras abren la diagonal de su alfil de f8. Tú enrocas pronto: el rey queda detrás de g3 y del alfil, y la torre entra al juego.',
          hacer: [{ marcar: ['g1', 'f1'], tipo: 'luz' }],
        },
        {
          san: 'Be7 d3',
          di: 'El alfil negro sale a e7. d3 es el peón clave del sistema: protege la casilla e4 y deja listo el avance e4 con apoyo.',
          hacer: [{ marcar: ['d3'], tipo: 'sol' }, { marcar: ['e4'], tipo: 'objetivo' }],
        },
        {
          san: 'O-O Nbd2',
          di: 'Las negras enrocan. El caballo de b1 sale a d2 y apoya el avance de e4. Tapa un rato a tu alfil de c1, pero luego irá a f1 y lo liberará.',
          hacer: [{ flecha: ['d2', 'e4'] }],
        },
        {
          san: 'c5 e4',
          di: 'Las negras toman espacio con c5. Tú respondes con e4: peones en d3 y e4 y el alfil en g2. ¡Ese es el esquema de la apertura!',
          hacer: [{ marcar: ['d3', 'e4'], tipo: 'zona' }],
        },
        {
          san: 'Nc6 Re1',
          di: 'Las negras sacan el caballo a c6. La torre va a e1 para apoyar el peón de e4 y preparar el avance e5 cuando llegue el momento.',
          hacer: [{ flecha: ['e1', 'e4'] }],
        },
        {
          san: 'b5 e5',
          di: 'Las negras avanzan con b5 y atacan por el lado de la dama. Tú empujas e5: ganas espacio y echas al caballo de f6.',
          hacer: [{ flecha: ['e5', 'f6'] }],
        },
        {
          san: 'Nd7 Nf1 a5',
          di: 'El caballo negro se retira a d7. El tuyo va a f1 para saltar luego a e3 o h2. Cada bando ataca por su lado: tú hacia el rey y las negras por el flanco de dama.',
          hacer: [{ flecha: ['f1', 'e3'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a11-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnbqkb1r/ppp1pppp/5n2/3p4/8/5NP1/PPPPPP1P/RNBQKB1R w KQkq - 1 3',
        objetivo: 'llega', pieza: 'f1', destino: 'g2', solucion: ['f1g2'],
        enunciado: 'Ya jugaste Nf3 y g3. ¡Haz el fianchetto: pon el alfil en g2!',
        explicacion: 'Bg2 deja al alfil en la diagonal larga y protege a tu rey cuando enroques.',
        pistas: {
          'pieza-no-corresponde': 'Usa el alfil de f1, el que mira por la diagonal de g2.',
          'no-cumple-objetivo': 'El alfil de f1 baja en diagonal hasta g2, junto al peón de g3.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a11-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnbq1rk1/pp2bppp/4pn2/2pp4/8/3P1NP1/PPPNPPBP/R1BQ1RK1 w - - 0 7',
        objetivo: 'llega', pieza: 'e2', destino: 'e4', solucion: ['e2e4'],
        enunciado: 'Ya tienes peón en d3, caballo en d2 y alfil en g2. ¡Ocupa el centro con el peón de e!',
        explicacion: 'e4 completa el esquema: peones en d3 y e4 y alfil en g2. Es el centro del Ataque Índico de Rey.',
        pistas: {
          'pieza-no-corresponde': 'Usa el peón que está delante del rey, en e2.',
          'no-cumple-objetivo': 'El peón de e2 avanza dos pasos hasta e4.',
        },
      },
    },
    {
      tipo: 'explicacion',
      fen: 'r1bq1rk1/3nbppp/2n1p3/ppppP3/8/3P1NP1/PPP2PBP/R1BQRNK1 w - - 0 11',
      modo: 'suelta',
      pasos: [
        { di: 'Ya salió la apertura. ¿Y ahora qué? Estos son los planes del medio juego.', hacer: [] },
        { di: 'Tu peón de e5 quita f6 a las negras: con menos defensores, su rey sufre.', hacer: [{ limpiar: true }, { marcar: ['f6'], tipo: 'zona' }] },
        { di: 'Maniobra típica: Nf1, h4, Bf4 y el otro caballo por h2 a g4.', hacer: [{ limpiar: true }, { flecha: ['f1', 'h2'] }, { flecha: ['h2', 'g4'] }] },
        { di: 'Las negras avanzan b4 y a4 para atacar tu flanco de dama. No pierdas tiempo.', hacer: [{ limpiar: true }, { flecha: ['b5', 'b4'] }] },
        { di: 'Cuando convenga, c3 o d4 frenan sus peones.', hacer: [{ limpiar: true }, { flecha: ['c2', 'c3'] }] },
      ],
    },
    // Partida modelo tomada de los PGN de la carpeta de ajedrez (solo jugadas); comentarios propios, revisada con Stockfish.
    {
      tipo: 'linea',
      modelo: true,
      id: 'a11-modelo',
      titulo: 'Partida modelo: el peón en e5 y el ataque al rey',
      cabecera: 'Korchnoi – Rigo, 1985 · Blancas',
      lado: 'w',
      intro: 'Korchnoi con las blancas. El plan del Ataque Índico: peón en e5, caballos hacia h2 y peón h adelante.',
      pasos: [
        { san: 'Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7 d3 O-O Nbd2 c5 e4 Nc6 Re1 Qc7 e5 Nd7', di: 'Las blancas avanzan e5 y echan al caballo de f6 lejos del rey negro.' },
        { san: 'Qe2 b5 h4 a5 Nf1 b4 Bf4 Nb6 N1h2 Na4', di: 'h4, Nf1, Bf4 y N1h2: todo va al flanco del rey. Las negras avanzan en el flanco de dama.' },
        { san: 'Rab1 Ba6 Qd1 c4 d4 Qa7 c3 Bb5 Qc2 bxc3 bxc3 Nxc3 Qxc3 Bb4', di: 'Las blancas aguantan en el centro con d4 y c3. El caballo negro se lanza y se come c3.' },
        { san: 'Qe3 Bxe1 Qxe1 Ba4 Qc3 Rab8 Ra1 Qb6 Bc1 Nb4 Ne1 Rfc8 Ba3 Nc6 Nhf3 Na7 Bc5 Nb5 Qe3 Qd8 Rc1 Rxc5', di: 'Las negras ganan una torre por un alfil, pero las blancas mandan con sus piezas y el peón de e5.' },
        { san: 'dxc5 d4 Qf4 Nc3 Bf1 Nxa2 Rxc4 Bb3 Rxd4 Bd5 Bc4 Nb4 Qd2 Qc7 Bxd5 Nxd5 Qc2 Qc6 Ng5', di: 'El peón pasado y las piezas blancas dominan: caen los peones negros y el caballo entra en g5.' },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces el Ataque Índico de Rey! Alfil en g2, peones en d3 y e4, y mucho plan.' },
  ],
};
