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
        { san: 'd4 d5', di: 'Blancas: el peón avanza a d4 y pelea por el centro. Negras: el peón avanza a d5 y pelea por el centro.' },
        { san: 'c4 c6', di: 'Blancas: el peón avanza a c4. Negras: el peón avanza a c6 y defiende al peón de d5.' },
        { san: 'Nf3 Nf6', di: 'Blancas: el caballo sale a f3: una pieza más en juego. Negras: el caballo sale a f6 y defiende al peón de d5.' },
        { san: 'Nc3 dxc4', di: 'Blancas: el caballo sale a c3: una pieza más en juego. Negras: el peón come el peón de c4.' },
        { san: 'a4 Bf5', di: 'Blancas: el peón avanza a la casilla a4. Negras: el alfil sale a f5: una pieza más en juego.' },
        { san: 'e3 e6', di: 'Blancas: el peón avanza a e3 y defiende al peón de d4. Negras: el peón avanza a e6.' },
        { san: 'Bxc4 Nbd7', di: 'Blancas: el alfil come el peón de c4. Negras: el caballo sale a d7: una pieza más en juego.' },
        { san: 'O-O Bd6', di: 'Blancas: enrocan y el rey queda a salvo. Negras: el alfil sale a d6: una pieza más en juego.' },
        { san: 'Qe2 Ne4', di: 'Blancas: la dama va a e2. Negras: el caballo va a e4.' },
        { san: 'Nxe4 Bxe4', di: 'Blancas: el caballo come el caballo de e4 y ataca al alfil de d6. Negras: el alfil recupera en e4.' },
        { san: 'Nd2 Bg6', di: 'Blancas: el caballo va a d2 y ataca al alfil de e4. Negras: el alfil se aparta del ataque y va a g6.' },
        { san: '', resumen: true, di: 'En resumen: Las negras toman en c4, sacan el alfil a f5 y cambian un par de caballos. Menos piezas, menos apuro.' },
        { san: 'e4 Bc7', di: 'Blancas: el peón avanza a e4 y pelea por el centro. Negras: el alfil va a c7.' },
        { san: 'Bb3 O-O', di: 'Blancas: el alfil va a b3. Negras: enrocan y el rey queda a salvo.' },
        { san: 'f4 Nf6', di: 'Blancas: el peón avanza a f4. Negras: el caballo va a f6. Ojo: según la computadora, las blancas tenían algo mejor: el alfil va a c2.' },
        { san: 'Bc2 Qxd4+', di: 'Blancas: el alfil va a c2 y defiende al peón de e4. Negras: la dama come el peón de d4 y da jaque.' },
        { san: '', resumen: true, di: 'En resumen: Las blancas avanzan e4 y f4. Las negras esperan el momento y se comen el peón de d4.' },
        { san: 'Kh1 Qb4', di: 'Blancas: el rey se aparta del ataque y va a h1. Negras: la dama va a b4.' },
        { san: 'g4 Rad8', di: 'Blancas: el peón avanza a g4. Negras: la torre va a d8, sin peones que la tapen. Ojo: según la computadora, las negras tenían algo mejor: la dama va a c5.' },
        { san: 'f5 exf5', di: 'Blancas: el peón avanza a f5 y ataca al alfil de g6. Negras: el peón come el peón de f5.' },
        { san: 'exf5 Rfe8', di: 'Blancas: el peón recupera en f5 y ataca al alfil de g6. Negras: la torre va a e8, sin peones que la tapen y ataca a la dama de e2.', hacer: [{ flecha: ['e8', 'e2'] }] },
        { san: 'Qg2 Qxg4', di: 'Blancas: la dama se aparta del ataque y va a g2. Negras: la dama come el peón de g4.' },
        { san: '', resumen: true, di: 'En resumen: El centro blanco se adelantó demasiado: la dama negra come en g4 y las negras suman peones.' },
        { san: 'fxg6 hxg6', di: 'Blancas: el peón come el alfil de g6. Negras: el peón recupera en g6.' },
        { san: 'Bd1 Qxg2+', di: 'Blancas: el alfil va a d1 y ataca a la dama de g4. Negras: la dama come la dama de g2 y da jaque.' },
        { san: 'Kxg2 Rd4', di: 'Blancas: el rey recupera en g2. Negras: la torre va a d4.' },
        { san: 'Nf3 Rg4+', di: 'Blancas: el caballo va a f3 y ataca a la torre de d4. Negras: la torre se aparta del ataque, va a g4 y da jaque.' },
        { san: 'Kh3 Rd8', di: 'Blancas: el rey se aparta del ataque y va a h3. Negras: la torre va a d8, sin peones que la tapen.' },
        { san: 'Bg5 Rb4', di: 'Blancas: el alfil sale a g5: una pieza más en juego. Negras: la torre va a b4 y ataca al peón de b2.', hacer: [{ flecha: ['b4', 'b2'] }] },
        { san: 'Bd2', di: 'Blancas: el alfil va a d2 y ataca a la torre de b4.', hacer: [{ flecha: ['d2', 'b4'] }] },
        { san: '', resumen: true, di: 'En resumen: Se cambian las damas. Las negras quedan con peones de más y piezas muy activas.' },
        { san: 'Re4 Bb3', di: 'Negras: la torre va a e4, sin peones que la tapen. Blancas: el alfil sale a b3 y clava al peón: no puede moverse sin dejar a su rey en jaque. Ojo: según la computadora, las blancas tenían algo mejor: el rey va a g2.' },
        { san: 'Re2 Bc3', reto: true, di: '¡Jugada clave! La torre va a e2. La idea es seguir así: la torre va a d3, amenaza dar mate y ataca al alfil de b3. Blancas: el alfil va a c3 y defiende al peón de b2.' },
        { san: 'Rd3 Kh4', reto: true, di: '¡Jugada clave! La torre va a d3, amenaza dar mate y clava al caballo: no puede moverse sin dejar a su rey en jaque. Es un sacrificio: El rival tiene que defenderse del mate. Blancas: el rey va a h4.' },
        { san: 'Rxf3 Rxf3', di: 'Negras: la torre come el caballo de f3. Blancas: la torre recupera en f3.' },
        { san: 'Rxh2+ Rh3', reto: true, di: '¡Jugada clave! La torre come el peón de h2 y da jaque. Al final ganas una pieza. Blancas: la torre va a h3, sin peones que la tapen.' },
        { san: 'g5+ Kxg5', reto: true, di: '¡Jugada clave! El peón avanza a g5 y da jaque. Al final ganas una pieza. Blancas: el rey come el peón de g5.' },
        { san: 'Rxh3 Bd1', di: 'Negras: la torre come la torre de h3 y amenaza dar mate. Blancas: el alfil va a d1.' },
        { san: 'Ne4+', di: 'Negras: el caballo va a e4 y da jaque.' },
        { san: '', resumen: true, di: 'En resumen: Las torres entran por e2, h2 y d3 y el rey blanco queda perseguido. Las negras ganan.' },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la Defensa Eslava! c6, alfil afuera y un centro muy sólido.' },
  ],
};
