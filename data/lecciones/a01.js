// Apertura 1: La Italiana (Giuoco Piano) con blancas. 1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d4 exd4 6.cxd4 Bb4+ 7.Bd2 ...
// Todas las líneas (principal y variantes) se comprobaron con el explorador de Lichess (partidas de maestros, lichess.ovh/masters).
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'a01',
  numero: 1,
  titulo: 'La Italiana',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'La Italiana',
      texto: 'Una apertura clásica y amigable: centro, alfil a c4 y enroque.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a01-linea',
      titulo: 'La Italiana: Giuoco Piano',
      cabecera: 'La Italiana · Giuoco Piano · con blancas',
      lado: 'w',
      intro: 'La Italiana es una de las aperturas más antiguas y queridas. Llevas las blancas: pelea por el centro, saca tus piezas y enroca. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Las blancas abren con el peón del rey: ¡quieren el centro! Las negras responden igual. Con este duelo de peones empiezan miles de partidas.',
          hacer: [{ marcar: ['d4', 'e4', 'd5', 'e5'], tipo: 'zona' }],
        },
        {
          san: 'Nf3 Nc6',
          di: 'El caballo sale a f3, ataca el peón de e5 y le deja libre el camino al alfil. Las negras defienden el peón con su caballo. ¡Primero las piezas pequeñas!',
          hacer: [{ flecha: ['f3', 'e5'] }],
        },
        {
          san: 'Bc4',
          di: 'El alfil apunta a f7, el peón más débil de las negras: solo lo protege el rey. Además prepara el enroque. Así nace la Italiana.',
          hacer: [{ flecha: ['c4', 'f7'] }, { marcar: ['f7'], tipo: 'pista' }],
          variantes: [
            {
              nombre: '3…Nf6: la trampa del Hígado Frito',
              san: 'Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3',
              di: 'Si las negras comen con 5…Nxd5?, las blancas sacrifican el caballo en f7 y el rey negro sale al centro, sin enroque y en peligro. Lo correcto era 5…Na5.',
            },
            {
              nombre: '3…Nf6 4.d4: abrir el juego',
              san: 'Nf6 d4 exd4 O-O Nxe4 Re1 d5 Bxd5 Qxd5 Nc3 Qa5',
              di: 'Las blancas ofrecen un peón para abrir líneas. Si las negras lo comen con 5…Nxe4, Re1 las incomoda y tras Bxd5 y Nc3 la dama negra debe huir: las blancas ganan tiempo.',
            },
          ],
        },
        {
          san: 'Bc5',
          di: 'Las negras copian la idea: su alfil apunta a f2, el punto débil blanco. Es un duelo de espejos. A esta posición se le llama Giuoco Piano: "juego tranquilo".',
          hacer: [{ flecha: ['c5', 'f2'] }, { marcar: ['f2'], tipo: 'pista' }],
          variantes: [
            {
              nombre: '4.d3: el plan tranquilo (Pianissimo)',
              san: 'd3 Nf6 O-O d6 c3 a6 a4',
              di: 'Con d3 y el enroque las blancas van despacio: refuerzan e4, ponen el rey a salvo y preparan d4 más adelante. Es el Giuoco Pianissimo: "juego muy tranquilo".',
            },
          ],
        },
        {
          san: 'c3 Nf6',
          di: 'c3 prepara el empujón d4 para llevarse todo el centro, y le da al alfil una casilla para retirarse. Las negras sacan su caballo y atacan el peón de e4.',
          hacer: [{ marcar: ['d4'], tipo: 'objetivo' }, { flecha: ['f6', 'e4'] }],
        },
        {
          san: 'd4 exd4',
          di: '¡Golpe al centro! El peón de d4 ataca al peón negro y al alfil de c5. Las negras comen en d4, pero eso solo abre la puerta de la recaptura.',
          hacer: [{ flecha: ['d4', 'c5'] }, { flecha: ['d4', 'e5'] }],
        },
        {
          san: 'cxd4 Bb4+',
          di: 'Las blancas recuperan el peón y ya tienen dos peones en el centro: d4 y e4. Las negras responden con jaque para ganar un poco de tiempo.',
          hacer: [{ marcar: ['d4', 'e4'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '7.Nc3: el ataque Möller',
              san: 'Nc3 Nxe4 O-O Bxc3 d5 Bf6 Re1 Ne7 Rxe4 d6',
              di: 'Con Nc3 las blancas dejan que las negras coman e4: a cambio recuperan el caballo, ganan mucho espacio y las negras quedan algo atrasadas. Es afilado, ¡pero muy vistoso!',
            },
          ],
        },
        {
          san: 'Bd2',
          di: 'Con Bd2 las blancas cubren el jaque y sacan una pieza más. Ahora, si las negras cambian el alfil, las blancas recapturan con un caballo.',
          hacer: [{ flecha: ['d2', 'b4'] }],
          variantes: [
            {
              nombre: '7…Nxe4: sacrificio en f7',
              san: 'Nxe4 Bxb4 Nxb4 Bxf7+ Kxf7 Qb3+ d5 Ne5+',
              di: 'Si las negras se llevan el peón, Bxb4 y luego Bxf7+ arrastran su rey al centro. Con Qb3+ y Ne5+ hay mucho juego, pero Stockfish la ve igualada: es una línea afilada, no una trampa que gane.',
            },
          ],
        },
        {
          san: 'Bxd2+ Nbxd2',
          di: 'Cambio de alfiles. Las blancas recapturan con el caballo de b1: así sacan otra pieza y mantienen el de f3 vigilando el centro. ¡Cada jugada suma!',
          hacer: [{ marcar: ['d2', 'f3'], tipo: 'sol' }],
        },
        {
          san: 'd5 exd5',
          di: 'Las negras rompen con d5: quieren cambiar peones y liberar su juego. Las blancas toman en d5. Fíjate: aún hay que sacar el rey a un lugar seguro.',
          hacer: [{ marcar: ['d5'], tipo: 'pista' }],
        },
        {
          san: 'Nxd5 Qb3',
          di: 'Las negras recuperan el peón. La dama sale a b3 con doble idea: apunta al peón de b7 y respalda al alfil, que ya mira al caballo de d5.',
          hacer: [{ flecha: ['b3', 'b7'] }, { flecha: ['c4', 'd5'] }],
        },
        {
          san: 'Nce7 O-O O-O',
          di: 'Las negras defienden con Nce7 y las dos partes enrocan. Las blancas tienen piezas activas, un peón en d4 y el rey a salvo. ¡Esa es la receta de la Italiana!',
          hacer: [{ marcar: ['g1', 'f1'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a01-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqk2r/pppp1ppp/2n2n2/2b5/2BpP3/2P2N2/PP3PPP/RNBQK2R w KQkq - 0 6',
        objetivo: 'llega', pieza: 'c3', destino: 'd4', solucion: ['c3d4'],
        enunciado: 'Las negras comieron tu peón en d4. ¡Recupéralo y arma el centro!',
        explicacion: 'cxd4: otra vez tienes peones en d4 y e4, el centro es tuyo.',
        pistas: { 'no-cumple-objetivo': 'Come con el peón de c3, que mira hacia d4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a01-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 6',
        objetivo: 'captura', destino: 'f7', solucion: ['g5f7'],
        enunciado: 'Las negras comieron un peón con el caballo. ¡Castígalo en f7!',
        explicacion: 'Nxf7 ataca la dama y la torre a la vez. Es la trampa del Hígado Frito.',
        pistas: { 'no-cumple-objetivo': 'Tu caballo de g5 puede saltar a comer en f7.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: 'r1bq1rk1/ppp1nppp/8/3n4/2BP4/1Q3N2/PP1N1PPP/R4RK1 w - - 4 12',
      modo: 'suelta',
      pasos: [
        { di: 'Ya salió la apertura. ¿Y ahora qué? Estos son los planes del medio juego.', hacer: [] },
        { di: 'Abierto el centro, las piezas salen rápido: busca la columna e y la diagonal hacia f7.', hacer: [{ limpiar: true }, { marcar: ['e1'], tipo: 'zona' }, { marcar: ['f7'], tipo: 'zona' }] },
        { di: 'Si las negras no han enrocado, no cambies todo: ataca mientras su rey está en el centro.', hacer: [{ limpiar: true }, { marcar: ['e8'], tipo: 'zona' }] },
        { di: 'Con un peón solo en d4, cuídalo con piezas y avánzalo cuando abra líneas.', hacer: [{ limpiar: true }, { flecha: ['d4', 'd5'] }] },
        { di: 'Las negras quieren un caballo firme en d5 y cambiar piezas. Quítales esa casilla si puedes.', hacer: [{ limpiar: true }, { marcar: ['d5'], tipo: 'zona' }] },
      ],
    },
    // Partida modelo tomada de los PGN de la carpeta de ajedrez (solo jugadas); comentarios propios, revisada con Stockfish.
    {
      tipo: 'linea',
      modelo: true,
      id: 'a01-modelo',
      titulo: 'Partida modelo: atacar al rey en el centro',
      cabecera: 'Steinitz – Bardeleben, 1895 · Blancas',
      lado: 'w',
      intro: 'Steinitz lleva las blancas. Mira la gran idea de la Italiana: centro abierto, torre en la columna e y el rey negro sin poder enrocar.',
      pasos: [
        { san: 'e4 e5', di: 'Blancas: el peón avanza a e4 y pelea por el centro. Negras: el peón avanza a e5 y pelea por el centro.' },
        { san: 'Nf3 Nc6', di: 'Blancas: el caballo sale a f3 y ataca al peón de e5. Negras: el caballo sale a c6 y defiende al peón de e5.' },
        { san: 'Bc4 Bc5', di: 'Blancas: el alfil sale a c4: una pieza más en juego. Negras: el alfil sale a c5: una pieza más en juego.' },
        { san: 'c3 Nf6', di: 'Blancas: el peón avanza a c3. Negras: el caballo sale a f6 y ataca al peón de e4.', hacer: [{ flecha: ['f6', 'e4'] }] },
        { san: 'd4 exd4', di: 'Blancas: el peón avanza a d4, pelea por el centro y ataca al alfil de c5. Negras: el peón come el peón de d4.' },
        { san: 'cxd4 Bb4+', di: 'Blancas: el peón recupera en d4 y ataca al alfil de c5. Negras: el alfil se aparta del ataque, va a b4 y da jaque.' },
        { san: 'Nc3 d5', di: 'Nc3 es un gambito muy antiguo: las blancas dejan comer el peón de e4 para sacar piezas rápido. Las negras no se arriesgan y contestan en el centro con d5. Ojo: según la computadora, las negras tenían algo mejor: el caballo come en e4.', hacer: [{ flecha: ['d5', 'c4'] }] },
        { san: 'exd5 Nxd5', di: 'Blancas: el peón come el peón de d5 y ataca al caballo de c6. Negras: el caballo recupera en d5.' },
        { san: '', resumen: true, di: 'En resumen: Se abre el centro: c3 y d4 dan a las blancas un peón central, y las negras contestan con d5 para no quedar aplastadas.' },
        { san: 'O-O Be6', di: 'Blancas: enrocan y el rey queda a salvo. Negras: el alfil sale a e6 y defiende al caballo de d5.' },
        { san: 'Bg5 Be7', di: 'Bg5 ataca a la dama y las negras se tapan con el alfil en e7. El problema de las negras es que su rey todavía está en el centro. Ojo: según la computadora, las blancas tenían algo mejor: la torre va a e1.' },
        { san: 'Bxd5 Bxd5', di: 'Blancas: el alfil come el caballo de d5. Negras: el alfil recupera en d5.' },
        { san: 'Nxd5 Qxd5', di: 'Blancas: el caballo recupera en d5. Negras: la dama recupera en d5.' },
        { san: 'Bxe7 Nxe7', di: 'Blancas: el alfil come el alfil de e7. Negras: el caballo recupera en e7.' },
        { san: 'Re1 f6', di: 'Blancas: la torre va a e1, sin peones que la tapen y clava al caballo: no puede moverse sin dejar a su rey en jaque. Negras: el peón avanza a f6.' },
        { san: '', resumen: true, di: 'En resumen: Las blancas cambian piezas y ponen la torre en e1. El rey negro no ha enrocado y se queda en el centro: ese es el blanco.' },
        { san: 'Qe2 Qd7', di: 'La dama va a d7 y no a d6, porque allí las blancas podrían atacarla con jaque desde b5 y ganar tiempo.' },
        { san: 'Rac1 c6', di: 'Rac1 trae la última pieza y las negras contestan c6 para dar apoyo al centro. Los expertos dicen que aquí el rey negro debía ir antes a f7. Ojo: según la computadora, las negras tenían algo mejor: el rey va a f7.' },
        { san: 'd5 cxd5', di: '¡La ruptura! Steinitz avanza d5 en el centro: quien tiene ventaja debe atacar. El peón se entrega para que el caballo blanco quede libre.' },
        { san: 'Nd4', di: 'Blancas: el caballo va a d4.' },
        { san: '', resumen: true, di: 'En resumen: Qe2 y Rc1 juntan más piezas. Con 17.d5 se regala un peón para abrir la casilla d4 a un caballo.' },
        { san: 'Kf7 Ne6', di: 'Negras: el rey va a f7. Blancas: el caballo va a e6.' },
        { san: 'Rhc8', di: 'Negras: la torre va a c8, sin peones que la tapen.' },
        { san: 'Qg4', reto: true, di: '¡Jugada clave! La dama va a g4. La idea es seguir así: el caballo va a g5, da jaque y ataca al peón.' },
        { san: '', resumen: true, di: 'En resumen: El caballo salta a e6 y la dama sale a g4. Todo apunta al rey negro y a g7.' },
        { san: 'g6', di: 'Negras: el peón avanza a g6.' },
        { san: 'Ng5+ Ke8', reto: true, di: '¡Jugada clave! El caballo va a g5, da jaque y ataca al peón. Es un sacrificio: al final ganas una pieza. Negras: el rey se aparta del ataque, va a e8 y defiende a la dama de d7.' },
        { san: 'Rxe7+ Kf8', di: '¡Jugada clave! Una combinación asombrosa: la torre entra en e7 con jaque. Las negras no pueden comerla con tranquilidad, porque el ataque blanco sigue con más jaques.', hacer: [{ flecha: ['f8', 'e7'] }] },
        { san: 'Rf7+ Kg8', reto: true, di: '¡Jugada clave! La torre sigue dando jaque desde f7. Ojo: comer la dama ahora sería un grave error, porque la torre negra daría jaque en la primera fila.' },
        { san: 'Rg7+ Kh8', reto: true, di: '¡Jugada clave! La torre persigue al rey de casilla en casilla. Nadie puede comerla sin perder algo más grande.', hacer: [{ flecha: ['h8', 'g7'] }] },
        { san: 'Rxh7+', reto: true, di: '¡Jugada clave! El golpe final. Cuentan que las negras se levantaron y se fueron de la sala, y Steinitz mostró a los presentes cómo se terminaba.', hacer: [{ flecha: ['h7', 'd7'] }] },
        { san: '', resumen: true, di: 'En resumen: La torre se mete en e7, f7, g7 y h7 dando jaque sin parar, y las negras no la pueden comer sin perder. ¡Una de las combinaciones más famosas!' },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la Italiana! Centro, piezas fuera y enroque.' },
  ],
};
