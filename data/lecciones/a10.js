// Apertura básica 10: Defensa Eslava con negras. 1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 dxc4 5.a4 Bf5 6.e3 e6 7.Bxc4 Bb4 8.O-O Nbd7 9.Qe2 Bg6 10.e4 O-O
// Fuentes PGN (cursos de Eric): "Short & Sweet: The Slav", "The Slav - Move by Move" (Lakdawala) y "Crush the Slav with the Boor Attack".
// Cada jugada (línea principal y variantes) se buscó con tools/explorar-apertura.mjs; 8...Nbd7 9.Qe2 Bg6 10.e4 O-O aparece en 5 líneas del curso de Lakdawala.
// Los ejercicios usan el tablero volteado (colores invertidos) porque siempre mueven las blancas: es la misma posición vista desde las negras.
// Estilo: peones centrales. Las explicaciones de Capi son originales (CC BY 4.0).

export default {
  id: 'a10',
  numero: 10,
  titulo: 'Defensa Eslava',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Defensa Eslava',
      texto: 'Con c6 proteges d5 y tu alfil de dama sale libre antes de encerrarse.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a10-eslava',
      titulo: 'Defensa Eslava: línea principal',
      cabecera: 'Defensa Eslava · Línea principal · con negras · peones centrales',
      lado: 'b',
      intro: 'La Defensa Eslava es una forma muy sólida de responder a 1.d4. Llevas las negras: c6 defiende d5 y sacas el alfil de c8 antes de cerrar con e6. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'd4 d5',
          di: 'Las blancas abren con el peón de dama. Tú contestas igual y te quedas con un peón firme en el centro.',
          hacer: [{ marcar: ['d4', 'd5'], tipo: 'zona' }],
        },
        {
          san: 'c4 c6',
          di: 'Las blancas atacan tu peón de d5. En vez de e6, juegas c6: lo defiendes con un peón y el alfil de c8 sigue libre para salir. Esa es la gran idea de la Eslava.',
          hacer: [{ flecha: ['c4', 'd5'] }, { flecha: ['c8', 'f5'] }],
          variantes: [
            {
              nombre: '3.cxd5: cambio de peones',
              san: 'cxd5 cxd5 Nc3 Nf6 Bf4 Nc6',
              di: 'Si las blancas cambian en d5, recapturas con el peón de c y conservas un peón central. Sacas los caballos a f6 y c6 y desarrollas con calma.',
            },
            {
              nombre: '3.Nc3: llegas a lo mismo',
              san: 'Nc3 Nf6 Nf3 dxc4 a4 Bf5',
              di: 'Si las blancas sacan primero el caballo de b1, llegas a la misma posición por otro camino: tras Nf3 sigues con dxc4 y Bf5.',
            },
          ],
        },
        {
          san: 'Nf3 Nf6',
          di: 'Las blancas sacan el caballo a f3 y tú el tuyo a f6: los dos vigilan el centro. Todavía no sueltas el peón de d5.',
          hacer: [{ marcar: ['f3', 'f6'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '4.e3: el alfil sale antes',
              san: 'e3 Bf5 Nc3 e6 Nh4 Bg6',
              di: 'Si las blancas juegan e3, sacas el alfil a f5 antes de cerrar con e6. Si lo atacan con Nh4, se retira a g6; si lo cambian, recapturas con hxg6.',
            },
          ],
        },
        {
          san: 'Nc3 dxc4',
          di: 'Las blancas suman presión sobre d5. Ahora sí capturas en c4. El peón extra dura poco, pero con ese cambio ya puedes sacar el alfil de c8.',
          hacer: [{ marcar: ['c4'], tipo: 'sol' }],
        },
        {
          san: 'a4 Bf5',
          di: 'a4 impide que defiendas el peón con b5. Tú aprovechas y sacas el alfil a f5, fuera de la cadena de peones, antes de jugar e6.',
          hacer: [{ marcar: ['f5'], tipo: 'sol' }, { marcar: ['b5'], tipo: 'x' }],
        },
        {
          san: 'e3 e6',
          di: 'e3 prepara recuperar el peón. Con e6 abres la diagonal del alfil de f8 y refuerzas el centro. Tu alfil de f5 ya salió: ¡no quedó encerrado!',
          hacer: [{ flecha: ['f8', 'b4'] }],
        },
        {
          san: 'Bxc4 Bb4',
          di: 'Las blancas recuperan el peón. Bb4 clava el caballo de c3 contra el rey: no puede moverse, y las blancas deberán buscar cómo soltarlo.',
          hacer: [{ flecha: ['b4', 'e1'] }, { marcar: ['c3'], tipo: 'objetivo' }],
        },
        {
          san: 'O-O Nbd7',
          di: 'Las blancas enrocan. Tu caballo de b8 sale a d7 y protege al de f6. Ya solo te falta enrocar: casi todas tus piezas están en juego.',
          hacer: [{ marcar: ['d7'], tipo: 'sol' }],
        },
        {
          san: 'Qe2 Bg6',
          di: 'La dama blanca sale a e2 y prepara e4. Tu alfil se va a g6 antes de que lo ataquen: sigue vivo y vigila una diagonal larga hacia la casilla b1.',
          hacer: [{ flecha: ['f5', 'g6'] }],
        },
        {
          san: 'e4 O-O',
          di: 'Las blancas toman espacio con e4. Tú enrocas: rey a salvo y torre lista para jugar. Posición sólida, con todas tus piezas bien colocadas.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a10-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqkb1r/pp2pppp/2n2n2/2pp4/3P4/2P2N2/PP2PPPP/RNBQKB1R w KQkq - 3 4',
        objetivo: 'captura', destino: 'c5', solucion: ['d4c5'],
        enunciado: 'Al espejo: tú mueves desde abajo. Captura el peón de c5 con tu peón de d.',
        explicacion: 'Es dxc4 en la partida real: ganas un peón por un rato y liberas a tu alfil de dama.',
        pistas: { 'no-cumple-objetivo': 'Tu peón de d4 puede comer el peón rival que está en c5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a10-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqkb1r/1p2pppp/2n2n2/p1Pp4/8/2P2N2/PP2PPPP/RNBQKB1R w KQkq - 0 5',
        objetivo: 'llega', pieza: 'c1', destino: 'f4', solucion: ['c1f4'],
        enunciado: 'Al espejo: ya tienes un peón extra. Saca el alfil de c1 fuera de los peones, a f4.',
        explicacion: 'En la partida real es Bf5: el alfil sale al lado de afuera antes de que juegues e6.',
        pistas: {
          'pieza-no-corresponde': 'Usa el alfil que está junto a tu dama, en c1.',
          'no-cumple-objetivo': 'El alfil de c1 va en diagonal hasta f4.',
        },
      },
    },
    {
      tipo: 'explicacion',
      fen: 'r2q1rk1/pp1n1ppp/2p1pnb1/8/PbBPP3/2N2N2/1P2QPPP/R1B2RK1 w - - 1 11',
      modo: 'suelta',
      pasos: [
        { di: 'Ya salió la apertura. ¿Y ahora qué? Estos son los planes del medio juego.', hacer: [] },
        { di: 'Tu alfil ya salió antes de e6: no queda encerrado. Úsalo para mirar e4.', hacer: [{ limpiar: true }, { flecha: ['g6', 'e4'] }] },
        { di: 'Los golpes de la Eslava son c5 y e5: elige uno cuando estés desarrollado.', hacer: [{ limpiar: true }, { flecha: ['c6', 'c5'] }, { flecha: ['e6', 'e5'] }] },
        { di: 'El caballo de b6 o d7 vigila las casillas e5 y c5.', hacer: [{ limpiar: true }, { flecha: ['d7', 'e5'] }] },
        { di: 'Las blancas quieren e4, con un centro fuerte. No lo dejes avanzar sin presionarlo.', hacer: [{ limpiar: true }, { flecha: ['e4', 'e5'] }] },
      ],
    },
    // Partida modelo tomada de los PGN de la carpeta de ajedrez (solo jugadas); comentarios propios, revisada con Stockfish.
    {
      tipo: 'linea',
      modelo: true,
      id: 'a10-modelo',
      titulo: 'Partida modelo: contragolpe contra el centro',
      cabecera: 'Euwe – Alekhine, 1937 · Negras',
      lado: 'b',
      intro: 'Alekhine lleva las negras ante Euwe. Cuando las blancas levantan un centro grande con e4 y f4, la respuesta es golpearlo con las piezas.',
      pasos: [
        { san: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Nbd7 O-O Bd6 Qe2 Ne4 Nxe4 Bxe4 Nd2 Bg6', di: 'Las negras toman en c4, sacan el alfil a f5 y cambian un par de caballos. Menos piezas, menos apuro.' },
        { san: 'e4 Bc7 Bb3 O-O f4 Nf6 Bc2 Qxd4+', di: 'Las blancas avanzan e4 y f4. Las negras esperan el momento y se comen el peón de d4.' },
        { san: 'Kh1 Qb4 g4 Rad8 f5 exf5 exf5 Rfe8 Qg2 Qxg4', di: 'El centro blanco se adelantó demasiado: la dama negra come en g4 y las negras suman peones.' },
        { san: 'fxg6 hxg6 Bd1 Qxg2+ Kxg2 Rd4 Nf3 Rg4+ Kh3 Rd8 Bg5 Rb4 Bd2', di: 'Se cambian las damas. Las negras quedan con peones de más y piezas muy activas.' },
        { san: 'Re4 Bb3 Re2 Bc3 Rd3 Kh4 Rxf3 Rxf3 Rxh2+ Rh3 g5+ Kxg5 Rxh3 Bd1 Ne4+', di: 'Las torres entran por e2, h2 y d3 y el rey blanco queda perseguido. Las negras ganan.' },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la Defensa Eslava! c6, alfil afuera y un centro muy sólido.' },
  ],
};
