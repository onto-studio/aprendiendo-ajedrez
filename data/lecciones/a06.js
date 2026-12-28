// Apertura básica 6: Sistema Londres con blancas. 1.d4 d5 2.Bf4 Nf6 3.e3 e6 4.Nf3 c5 5.Nbd2 Nc6 6.c3 Bd6 7.Bg3 O-O 8.Bd3 Qe7 9.Ne5 Nd7 10.Nxd7 Qxd7
// Fuentes PGN (cursos de Eric): "Short & Sweet: The London System", "The London System - Essential Theory" (Bartholomew y Barrish) y "LTR London System" (Sahaj y Srinath).
// Cada jugada (línea principal y variantes) se buscó con tools/explorar-apertura.mjs.
// Comprobado con Stockfish (prof. 18): tras 6...Bd6 la mejor jugada blanca es 7.Bg3 (+0,20); tras 3...c5 4.Nf3 Qb6 5.Nbd2 Qxb2 6.Rb1 Qa3 7.c4 las blancas quedan algo mejor (+0,5 a +0,65).
// Estilo: peones centrales. Las explicaciones de Capi son originales (CC BY 4.0).

export default {
  id: 'a06',
  numero: 6,
  titulo: 'Sistema Londres',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Sistema Londres',
      texto: 'Un plan fácil de recordar: casi siempre juegas lo mismo, sin importar qué haga el rival.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a06-londres',
      titulo: 'Sistema Londres',
      cabecera: 'Sistema Londres · con blancas · peones centrales',
      lado: 'w',
      intro: 'El Sistema Londres es un esquema fácil: casi siempre juegas las mismas jugadas, contra casi todo. Llevas las blancas: alfil a f4, peones en d4, e3 y c3, y caballos a f3 y d2. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'd4 d5',
          di: 'Las blancas abren con el peón de dama y las negras contestan igual. Es el comienzo de muchas partidas tranquilas.',
          hacer: [{ marcar: ['d4', 'd5'], tipo: 'zona' }],
        },
        {
          san: 'Bf4',
          di: 'Antes de mover el peón de e, el alfil de c1 sale a f4. Así no queda encerrado detrás de tus propios peones. Ese es el truco de toda la apertura.',
          hacer: [{ flecha: ['c1', 'f4'] }],
          variantes: [
            {
              nombre: '2…Bf5: copiar al alfil',
              san: 'Bf5 e3 e6 Bd3 Bxd3 Qxd3 c6 Nd2 Nf6 Ngf3',
              di: 'Las negras también sacan su alfil. Las blancas lo cambian en d3 y recapturan con la dama; sigue el mismo plan: caballos a d2 y f3, y un juego sin sorpresas.',
            },
          ],
        },
        {
          san: 'Nf6 e3',
          di: 'Las negras sacan el caballo. El peón de e3 protege a d4 y deja al alfil de f4 en libertad, fuera de la cadena de peones.',
          hacer: [{ marcar: ['e3'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '3…c5 y 4…Qb6: ataque a b2',
              san: 'c5 Nf3 Qb6 Nbd2 Qxb2 Rb1 Qa3 c4',
              di: 'La dama negra se come b2, pero queda lejos de su rey. Las blancas ganan tiempo con Rb1 y c4 y quedan con una pequeña ventaja. Conviene conocer esta variante.',
            },
          ],
        },
        {
          san: 'e6 Nf3',
          di: 'Las negras abren la diagonal de su alfil de f8. El caballo blanco sale a f3 y vigila d4 y e5. Fíjate: el sistema se arma casi igual.',
          hacer: [{ marcar: ['f3'], tipo: 'sol' }],
        },
        {
          san: 'c5 Nbd2',
          di: 'El peón negro de c5 ataca a d4. Las blancas sacan el caballo de b1 a d2: protege al de f3 y no estorba al alfil de f4.',
          hacer: [{ flecha: ['c5', 'd4'] }],
        },
        {
          san: 'Nc6 c3',
          di: 'El caballo negro presiona otra vez d4. Con c3 lo defiendes con un peón: el centro blanco queda firme y la dama gana casillas para salir.',
          hacer: [{ marcar: ['c3', 'd4'], tipo: 'zona' }],
        },
        {
          san: 'Bd6 Bg3',
          di: 'Bd6 ataca al alfil de f4. Con Bg3 se retira sin perder su diagonal. Si lo cambian, recapturas con el peón de h2 y tu torre gana una columna.',
          hacer: [{ flecha: ['d6', 'f4'] }, { marcar: ['g3'], tipo: 'luz' }],
        },
        {
          san: 'O-O Bd3',
          di: 'Las negras enrocan. El alfil de f1 sale a d3 y apunta hacia el rey negro. Ya armaste el sistema: peones en d4, c3 y e3, y los alfiles bien puestos.',
          hacer: [{ flecha: ['d3', 'h7'] }],
          variantes: [
            {
              nombre: '8…b6: el golpe e4',
              san: 'b6 e4 dxe4 Nxe4 Nxe4 Bxe4 Bb7 dxc5 Bxc5',
              di: 'Si las negras juegan b6, las blancas rompen con e4: el centro se abre, se cambian caballos y el alfil de e4 queda muy activo.',
            },
          ],
        },
        {
          san: 'Qe7 Ne5',
          di: 'La dama negra se pone en e7. El caballo salta a e5, un puesto fuerte en el centro: desde ahí presiona al caballo de c6.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
        },
        {
          san: 'Nd7 Nxd7 Qxd7',
          di: 'Las negras cambian caballos para echar al intruso de e5. Las blancas tienen todo en su sitio: ya pueden enrocar y seguir con su plan.',
          hacer: [{ marcar: ['g1', 'f1'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a06-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2',
        objetivo: 'llega', pieza: 'c1', destino: 'f4', solucion: ['c1f4'],
        enunciado: 'Es el momento clave del Londres: saca el alfil de c1 antes de mover el peón de e.',
        explicacion: 'Bf4 pone al alfil fuera de la cadena de peones. Después podrás jugar e3 sin encerrarlo.',
        pistas: {
          'pieza-no-corresponde': 'Usa el alfil que corre por las casillas oscuras desde c1.',
          'no-cumple-objetivo': 'El alfil de c1 va en diagonal hasta f4.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a06-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqk2r/pp3ppp/2nbpn2/2pp4/3P1B2/2P1PN2/PP1N1PPP/R2QKB1R w KQkq - 1 7',
        objetivo: 'llega', pieza: 'f4', destino: 'g3', solucion: ['f4g3'],
        enunciado: 'El alfil de d6 ataca al tuyo. Retíralo a g3: si lo cambian, recapturas con el peón de h.',
        explicacion: 'Bg3 es lo mejor: el alfil sigue activo y, si lo cambian, recapturas con hxg3.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el alfil de f4, el que está siendo atacado.',
          'no-cumple-objetivo': 'Retira el alfil una casilla en diagonal, hacia el borde: a g3.',
        },
      },
    },
    {
      tipo: 'explicacion',
      fen: 'r1b2rk1/pp1q1ppp/2nbp3/2pp4/3P4/2PBP1B1/PP1N1PPP/R2QK2R w KQ - 0 11',
      modo: 'suelta',
      pasos: [
        { di: 'Ya salió la apertura. ¿Y ahora qué? Estos son los planes del medio juego.', hacer: [] },
        { di: 'Lleva tu caballo de d2 a f3: desde ahí puede saltar a e5, la casilla clave del Londres.', hacer: [{ limpiar: true }, { flecha: ['d2', 'f3'] }, { flecha: ['f3', 'e5'] }] },
        { di: 'Tu alfil de d3 apunta a h7. Con caballo y dama, el rey negro puede sufrir.', hacer: [{ limpiar: true }, { flecha: ['d3', 'h7'] }] },
        { di: 'Si no hay ataque, prepara e4 para abrir el centro.', hacer: [{ limpiar: true }, { flecha: ['e3', 'e4'] }] },
        { di: 'Las negras usan su peón de c5 y la dama contra d4 y b2. No olvides esos dos puntos.', hacer: [{ limpiar: true }, { flecha: ['c5', 'd4'] }] },
      ],
    },
    // Partida modelo tomada de los PGN de la carpeta de ajedrez (solo jugadas); comentarios propios, revisada con Stockfish.
    {
      tipo: 'linea',
      modelo: true,
      id: 'a06-modelo',
      titulo: 'Partida modelo: el caballo en e5 y el ataque',
      cabecera: 'Short – Susilodinata, 2019 · Blancas',
      lado: 'w',
      intro: 'Short con las blancas. Es la idea favorita del Londres: caballo en e5, dama a h3 y peones de g y h contra el rey negro.',
      pasos: [
        { san: 'd4 d5', di: 'Blancas: el peón avanza a d4 y pelea por el centro. Negras: el peón avanza a d5 y pelea por el centro.' },
        { san: 'Bf4 Nf6', di: 'Blancas: el alfil sale a f4: una pieza más en juego. Negras: el caballo sale a f6: una pieza más en juego.' },
        { san: 'e3 e6', di: 'Blancas: el peón avanza a e3. Negras: el peón avanza a e6.' },
        { san: 'Nf3 c5', di: 'Blancas: el caballo sale a f3: una pieza más en juego. Negras: el peón avanza a c5.' },
        { san: 'Nbd2 Be7', di: 'Blancas: el caballo sale a d2: una pieza más en juego. Negras: el alfil sale a e7: una pieza más en juego.' },
        { san: 'c3 O-O', di: 'Blancas: el peón avanza a c3 y defiende al peón de d4. Negras: enrocan y el rey queda a salvo.' },
        { san: 'Bd3 b6', di: 'Blancas: el alfil sale a d3: una pieza más en juego. Negras: el peón avanza a b6 y defiende al peón de c5.' },
        { san: 'Ne5 Bb7', di: 'La idea del Sistema Londres: centro firme, el alfil de casillas negras fuera de los peones y todas las piezas mirando al rey negro.' },
        { san: 'Qf3', di: 'Blancas: la dama va a f3.' },
        { san: '', resumen: true, di: 'En resumen: El alfil sale antes de e3, el caballo salta a e5 y la dama a f3. Las piezas miran al flanco del rey.' },
        { san: 'Nfd7 Qh3', di: 'Nfd7 aleja el caballo del rey negro, y eso se paga: cuando empieza el ataque en ese lado, falta un defensor.' },
        { san: 'g6 Ndf3', di: 'Negras: el peón avanza a g6. Blancas: el caballo va a f3 y defiende al peón de d4.' },
        { san: 'Nxe5 dxe5', di: 'Las blancas recapturan con el peón. El peón en e5 les da más espacio cerca del rey negro y sirve de base para atacar.' },
        { san: 'Ba6', di: 'Negras: el alfil va a la casilla a6 y ataca al alfil de d3.', hacer: [{ flecha: ['a6', 'd3'] }] },
        { san: '', resumen: true, di: 'En resumen: La dama pasa a h3. Las negras cambian en e5 y queda un peón blanco en e5 que quita la casilla f6 a sus caballos.' },
        { san: 'Bc2 Nc6', di: 'Bc2 evita que le cambien su buen alfil: en un ataque conviene conservar las piezas que apuntan al rey. Ojo: según la computadora, las negras tenían algo mejor: la dama va a c7.' },
        { san: 'Qh6 f5', reto: true, di: '¡Jugada clave! La dama va a h6. La idea es seguir así: el peón avanza a h4. Negras: el peón avanza a f5.' },
        { san: 'g4 Rf7', di: 'g4 responde al avance f5: las blancas golpean ese peón para abrir líneas hacia el rey negro. Ojo: según la computadora, las blancas tenían algo mejor: el peón avanza a h4.' },
        { san: 'gxf5 exf5', di: 'Blancas: el peón come el peón de f5 y ataca al peón de e6. Negras: el peón recupera en f5.' },
        { san: 'Rg1', reto: true, di: '¡Jugada clave! La torre va a g1, sin peones que la tapen y clava al peón: no puede moverse sin dejar a su rey en jaque. Es un sacrificio. La idea es seguir así: el peón avanza a h4.' },
        { san: '', resumen: true, di: 'En resumen: La dama entra en h6 y g4 abre líneas. La torre va a la columna g, justo frente al rey.' },
        { san: 'Qd7 h4', di: 'Negras: la dama va a d7 y defiende al peón de f5. Blancas: el peón avanza a h4.' },
        { san: 'Bf8', di: 'Negras: el alfil va a f8 y ataca a la dama de h6.', hacer: [{ flecha: ['f8', 'h6'] }] },
        { san: 'Qg5 Re8', reto: true, di: '¡Jugada clave! La dama se aparta del ataque y va a g5. Al final sales ganando material. Negras: la torre va a e8, sin peones que la tapen.' },
        { san: 'h5 Rg7', reto: true, di: '¡Jugada clave! El peón avanza a h5. Al final sales ganando material. Negras: la torre va a g7 y defiende al peón de g6.' },
        { san: 'hxg6 Rxg6', di: 'Blancas: el peón come el peón de g6. Negras: la torre recupera en g6 y ataca a la dama de g5.', hacer: [{ flecha: ['g6', 'g5'] }] },
        { san: 'Bxf5 Re6', reto: true, di: '¡Jugada clave! El alfil come el peón de f5 y ataca a la vez a la dama y a la torre. Es un sacrificio: al final ganas una pieza. Negras: la torre va a e6 y defiende a la torre de g6.' },
        { san: 'Qh5 Rxg1+', di: 'Blancas: la dama se aparta del ataque y va a h5. Negras: la torre come la torre de g1 y da jaque.' },
        { san: 'Nxg1', di: 'Blancas: el caballo recupera en g1.' },
        { san: '', resumen: true, di: 'En resumen: h4 y h5 siguen abriendo. El alfil come en f5 y la torre negra cae en g1.' },
        { san: 'Nd8 O-O-O', di: 'Negras: el caballo va a d8 y defiende a la torre de e6. Blancas: enrocan y el rey queda a salvo.' },
        { san: 'Kh8 Nh3', di: 'Negras: el rey va a h8. Blancas: el caballo sale a h3: una pieza más en juego.' },
        { san: 'Qb7 Bg5', di: 'Negras: la dama va a b7. Blancas: el alfil va a g5 y ataca al caballo de d8.', hacer: [{ flecha: ['g5', 'd8'] }] },
        { san: '', resumen: true, di: 'En resumen: El rey blanco ya está a salvo en el otro lado y el alfil llega a g5. El ataque es imparable.' },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces el Sistema Londres! Alfil a f4, peones e3 y c3, y a sacar los caballos.' },
  ],
};
