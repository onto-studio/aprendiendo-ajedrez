// Apertura 12: Defensa Moderna (básica, con negras · fianchetto).
// Línea principal: 1.e4 g6 2.d4 Bg7 3.Nc3 d6 4.Be3 a6 5.Qd2 b5 6.O-O-O Bb7 7.f3 Nd7 8.h4 h6 9.g4 Ngf6 10.Nge2 Nb6.
// Fuentes PGN de Eric (explorador): The Modern Defence – Move by Move y Modern Defence 2019 (Lakdawala), The Modern Defense
// Against Everything (Nemec) y Starting Out – The Pirc/Modern (Gallagher). La línea principal sale de Nemec ("Quickstarter Guide"),
// con 4.Be3 a6 5.Qd2 b5 6.O-O-O Bb7 7.f3 Nd7 y 8.h4 h6 9.g4 Ngf6 10.Nge2 Nb6; las variantes 3.Nf3 d6 4.Nc3 a6 5.Be2 b5,
// 3.c4 d6 4.Nc3 e5 5.d5 Nd7 y 4.f4 a6 5.Nf3 b5 6.Bd3 Nd7 7.Be3 Bb7 figuran en Lakdawala (y 4.f4 a6 en 194 líneas).
// Stockfish (prof. 18): tras 10…Nb6 la posición está equilibrada con un pequeño espacio extra para las blancas (+0,4);
// en la posición tras 1.e4 g6 2.d4 el fianchetto ...Bg7 queda a la par de ...d6 (+0,5; con colores volteados, Bg2).
// En el ejercicio 2 el motor prefiere 6…Nf6 (equivale a Nf3 volteado) por muy poco; 6…Bb7 queda a unos 0,2 peones y es la jugada
// más repetida en las partidas (52 de 58), por eso el enunciado indica la casilla.
// El niño lleva las negras (lado 'b'); los ejercicios usan la posición volteada (colores y filas invertidos) para que muevan las blancas.
// Las explicaciones son de Capi (originales, CC BY 4.0).

// Tras 1.e4 g6 2.d4, con colores volteados: aquí el alfil de f1 va a g2 (en la partida, 2…Bg7).
const ESPEJO_FIANCHETTO = 'rnbqkbnr/ppp2ppp/8/3pp3/8/6P1/PPPPPP1P/RNBQKBNR w KQkq - 0 2';
// Tras 6.O-O-O, con colores volteados: aquí el alfil de c1 va a b2 (en la partida, 6…Bb7).
const ESPEJO_SEGUNDO_ALFIL = '2kr1bnr/pppq1ppp/2n1b3/3pp3/1P6/P2P2P1/2P1PPBP/RNBQK1NR w KQ - 1 6';

export default {
  id: 'a12',
  numero: 12,
  titulo: 'Defensa Moderna',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Defensa Moderna',
      texto: 'Dejas el centro al rival y lo atacas desde lejos con el alfil. ¡Paciencia y puntería!',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a12-moderna',
      titulo: 'Defensa Moderna: plan con ...a6 y ...b5',
      cabecera: 'Defensa Moderna · sistema ...a6 y ...b5 · Negras · fianchetto',
      lado: 'b',
      intro: 'Tú llevas las negras. La Moderna es distinta a las demás: dejas que las blancas ocupen el centro con peones y lo atacas desde los lados con tus alfiles. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 g6',
          di: 'Las blancas abren con e4. Tú contestas g6: no tocas el centro, preparas un alfil en g7 que lo atacará desde lejos. Es una apertura de paciencia: primero construyen ellos, luego atacas tú.',
          hacer: [{ marcar: ['g6'], tipo: 'zona' }, { flecha: ['f8', 'g7'] }],
        },
        {
          san: 'd4 Bg7',
          di: 'Las blancas ocupan el centro con e4 y d4. Tu alfil en g7 (un fianchetto: alfil en el lado, con una diagonal larga) apunta a d4 y a todo el tablero. Será tu mejor pieza.',
          hacer: [{ flecha: ['g7', 'd4'] }, { marcar: ['g7'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '¿Y si 3.Nf3? (cerca de la Pirc)',
              san: 'Nf3 d6 Nc3 a6 Be2 b5 O-O Bb7',
              di: 'Con Nf3 las blancas sacan una pieza en vez de empujar. Tú sigues con d6 y a6/b5: tu plan es el mismo. Si juegas ...Nf6 en vez de ...a6, la partida pasa a ser una Defensa Pirc.',
            },
            {
              nombre: '¿Y si 3.c4? (más espacio)',
              san: 'c4 d6 Nc3 e5 d5 Nd7',
              di: 'Con c4 y d4 las blancas tienen mucho espacio. Tú contestas d6 y luego e5: las blancas cierran con d5, el centro se bloquea y tu caballo va a d7, desde donde puede seguir a c5 o a f6.',
            },
          ],
        },
        {
          san: 'Nc3 d6',
          di: 'Nc3 apoya el peón de e4. Tú juegas d6: frenas un posible avance de e5 y abres el camino a tu alfil de c8. Dos alfiles tuyos ya tienen futuro.',
          hacer: [{ marcar: ['d6'], tipo: 'zona' }, { marcar: ['c8'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '¿Y si 4.f4? (ataque rápido)',
              san: 'f4 a6 Nf3 b5 Bd3 Nd7 Be3 Bb7',
              di: 'Con f4 las blancas arman un centro enorme y quieren atacar. Tú sigues el mismo plan con a6 y b5, y sacas el alfil a b7 para vigilar e4. ¡No te asustes del ataque!',
            },
          ],
        },
        {
          san: 'Be3 a6',
          di: 'Be3 saca el alfil y se prepara para atacar tu rey. Tú juegas a6: este pequeño peón prepara b5 para ganar espacio en el flanco de dama, lejos del ataque blanco.',
          hacer: [{ flecha: ['a6', 'b5'] }, { marcar: ['a6'], tipo: 'pista' }],
        },
        {
          san: 'Qd2 b5',
          di: 'Qd2 prepara Bh6 para cambiar tu alfil de g7: un plan típico de las blancas. Tú sigues con b5, ganando espacio, y sacarás el alfil de c8 a su mejor casilla.',
          hacer: [{ flecha: ['e3', 'h6'] }, { marcar: ['b5'], tipo: 'zona' }],
        },
        {
          san: 'O-O-O Bb7',
          di: 'Las blancas enrocan largo, ¡justo donde avanzan tus peones! Tú pones el segundo alfil en b7. Ahora tienes dos alfiles apuntando al centro desde los lados: ese es el sello de la Moderna.',
          hacer: [{ flecha: ['b7', 'e4'] }, { flecha: ['g7', 'd4'] }],
        },
        {
          san: 'f3 Nd7',
          di: 'f3 protege e4 y prepara el ataque con los peones g y h. Tú juegas Nd7: el caballo vigila e5 y b6, y deja libre la casilla f6 para tu otro caballo.',
          hacer: [{ marcar: ['f6'], tipo: 'luz' }, { flecha: ['d7', 'e5'] }],
        },
        {
          san: 'h4 h6',
          di: 'Las blancas lanzan el peón de h contra tu rey. Con h6 vigilas la casilla g5 y le cierras el paso a Bh6: tu alfil de g7 no será cambiado tan fácil.',
          hacer: [{ marcar: ['h6'], tipo: 'zona' }, { marcar: ['g5'], tipo: 'luz' }],
        },
        {
          san: 'g4 Ngf6',
          di: 'g4 gana más espacio. Tú sacas el caballo a f6: ataca a la vez e4 y g4. Los dos dependen del peón de f3, así que las blancas deben cuidarlo.',
          hacer: [{ flecha: ['f6', 'e4'] }, { flecha: ['f6', 'g4'] }],
        },
        {
          san: 'Nge2 Nb6',
          di: 'Las blancas sacan su otro caballo. Tú pones el tuyo en b6, activo en tu flanco de dama. Las blancas tienen algo más de espacio, pero tú tienes una posición sólida y jugadas claras como ...e6.',
          hacer: [{ marcar: ['b6'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a12-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: ESPEJO_FIANCHETTO,
        objetivo: 'llega', pieza: 'f1', destino: 'g2', solucion: ['f1g2'],
        enunciado: 'La Moderna al revés. Ya tienes un peón en g3: pon tu alfil de f1 en la casilla g2, mirando al centro.',
        explicacion: 'Bg2: alfil en fianchetto, con la diagonal larga. Con las negras sería ...Bg7.',
        pistas: { 'no-cumple-objetivo': 'El alfil de f1 baja una casilla en diagonal hasta g2.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a12-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: ESPEJO_SEGUNDO_ALFIL,
        objetivo: 'llega', pieza: 'c1', destino: 'b2', solucion: ['c1b2'],
        enunciado: 'Ya empujaste a3 y b4. Ahora estrena tu segundo fianchetto: ¡alfil de c1 a b2!',
        explicacion: 'Bb2: segundo alfil en el lado. Con las negras sería ...Bb7, junto al alfil de g7.',
        pistas: { 'no-cumple-objetivo': 'Tu alfil de c1 va a b2, donde antes estaba tu peón.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: 'r2qk2r/1bp1ppb1/pn1p1npp/1p6/3PP1PP/2N1BP2/PPPQN3/2KR1B1R w kq - 3 11',
      modo: 'suelta',
      pasos: [
        { di: 'Ya salió la apertura. ¿Y ahora qué? Estos son los planes del medio juego.', hacer: [] },
        { di: 'Tu golpe es c5: ataca la base del centro blanco y abre tu alfil de g7.', hacer: [{ limpiar: true }, { flecha: ['c7', 'c5'] }] },
        { di: 'El avance b5 y b4 echa al caballo de c3 y busca al rey enrocado largo.', hacer: [{ limpiar: true }, { flecha: ['b5', 'b4'] }] },
        { di: 'Desarrolla antes de abrir: tu rey también debe estar a salvo.', hacer: [{ limpiar: true }, { marcar: ['g8'], tipo: 'zona' }] },
        { di: 'Las blancas quieren h4 y h5 o e5 para atacar. Contesta en el centro.', hacer: [{ limpiar: true }, { marcar: ['d4'], tipo: 'zona' }] },
      ],
    },
    // Partida modelo tomada de los PGN de la carpeta de ajedrez (solo jugadas); comentarios propios, revisada con Stockfish.
    {
      tipo: 'linea',
      modelo: true,
      id: 'a12-modelo',
      titulo: 'Partida modelo: romper el centro y cazar al rey',
      cabecera: 'Hunt – Svidler, 2012 · Negras',
      lado: 'b',
      intro: 'Svidler lleva las negras. La Moderna deja que las blancas avancen; después golpea ese centro y abre líneas contra su rey.',
      pasos: [
        { san: 'e4 g6', di: 'Blancas: el peón avanza a e4 y pelea por el centro. Negras: el peón avanza a g6.' },
        { san: 'd4 Bg7', di: 'Blancas: el peón avanza a d4 y pelea por el centro. Negras: el alfil sale a g7: una pieza más en juego.' },
        { san: 'Nc3 d6', di: 'Blancas: el caballo sale a c3: una pieza más en juego. Negras: el peón avanza a d6.' },
        { san: 'Be3 a6', di: 'Blancas: el alfil sale a e3 y defiende al peón de d4. Negras: el peón avanza a la casilla a6.' },
        { san: 'f4 b5', di: 'Blancas: el peón avanza a f4. Negras: el peón avanza a b5.' },
        { san: 'Bd3 Bb7', di: 'Blancas: el alfil sale a d3: una pieza más en juego. Negras: el alfil sale a b7: una pieza más en juego.' },
        { san: 'Nf3 Nd7', di: 'Blancas: el caballo sale a f3 y defiende al peón de d4. Negras: el caballo sale a d7: una pieza más en juego.' },
        { san: 'e5 Nh6', di: 'e5 gana mucho espacio y es la gran amenaza blanca. Las negras sacan el caballo a h6, desde donde puede presionar ese centro.' },
        { san: 'Qe2 c5', di: 'Las negras juegan c5 para romper el centro. Es arriesgado abrirlo tan pronto, pero da mucho juego a sus piezas.' },
        { san: '', resumen: true, di: 'En resumen: Las negras juegan a6, b5, Bb7 y Nh6. El caballo de h6 irá a f5 para presionar d4.' },
        { san: 'dxc5 dxe5', di: 'Blancas: el peón come el peón de c5. Negras: el peón come el peón de e5.' },
        { san: 'fxe5 Qc7', di: 'Blancas: el peón recupera en e5. Negras: la dama va a c7.' },
        { san: 'e6 fxe6', di: 'Blancas: el peón avanza a e6 y ataca al caballo de d7. Negras: el peón come el peón de e6.' },
        { san: 'O-O-O Nf5', di: 'Blancas: enrocan y el rey queda a salvo. Negras: el caballo va a f5.' },
        { san: 'Ne4 O-O', di: 'Blancas: el caballo va a e4 y defiende al peón de c5. Negras: enrocan y el rey queda a salvo. Ojo: según la computadora, las blancas tenían algo mejor: el caballo va a g5.' },
        { san: '', resumen: true, di: 'En resumen: c5 y dxe5 rompen el centro. Las blancas responden e6, pero las negras ponen el caballo en f5 y enrocan.' },
        { san: 'Kb1 Bd5', di: 'Blancas: el rey va a b1. Negras: el alfil va a d5.' },
        { san: 'a3 Rab8', di: 'a3 parece inocente, pero le regala a las negras un punto de apoyo en b4 y el ataque contra el rey blanco gana fuerza. Ojo: según la computadora, las blancas tenían algo mejor: el alfil va a f2.' },
        { san: 'Bf2 b4', di: 'Blancas: el alfil va a f2. Negras: el peón avanza a b4.' },
        { san: 'a4 b3', di: 'b3 ablanda la fila de peones que protege al rey blanco. Para atacar un rey, primero se rompe su escudo.' },
        { san: 'c4', di: 'Blancas: el peón avanza a c4 y ataca al alfil de d5.', hacer: [{ flecha: ['c4', 'd5'] }] },
        { san: '', resumen: true, di: 'En resumen: El alfil va a d5 y b4-b3 abre el escudo del rey blanco, que se fue a b1.' },
        { san: 'Bxe4 Qxe4', di: 'Negras: el alfil come el caballo de e4 y clava al alfil: no puede moverse sin dejar a su rey en jaque. Blancas: la dama recupera en e4 y ataca al peón de e6.', hacer: [{ flecha: ['e4', 'e6'] }] },
        { san: 'Nxc5 Bxc5', di: 'Negras: el caballo come el peón de c5 y ataca a la vez a la dama y al peón. Blancas: el alfil recupera en c5.' },
        { san: 'Qxc5 Qxe6+', di: 'Negras: la dama recupera en c5. Blancas: la dama come el peón de e6, da jaque y ataca al peón.', hacer: [{ flecha: ['e6', 'a6'] }] },
        { san: 'Kh8 Rhe1', di: 'Negras: el rey se aparta del ataque y va a h8. Blancas: la torre va a e1, sin peones que la tapen.' },
        { san: 'Rb6 Qd5', di: 'Negras: la torre va a b6 y ataca a la dama de e6. Blancas: la dama se aparta del ataque, va a d5 y ataca a la dama de c5.', hacer: [{ flecha: ['d5', 'c5'] }] },
        { san: 'Qb4 Bxf5', di: 'Negras: la dama se aparta del ataque, va a b4 y ataca al peón de a4. Blancas: el alfil come el caballo de f5.' },
        { san: 'Qxa4 Nd4', di: 'Negras: la dama come el peón de a4. Blancas: el caballo va a d4 y defiende al alfil de f5.' },
        { san: 'Rxf5 Qd8+', di: 'Negras: la torre come el alfil de f5 y ataca a la dama de d5. Blancas: la dama se aparta del ataque, va a d8, da jaque y ataca a la torre.', hacer: [{ flecha: ['d8', 'b6'] }, { flecha: ['d8', 'e7'] }] },
        { san: 'Rf8', di: 'Negras: la torre se aparta del ataque, va a f8 y ataca a la dama de d8.', hacer: [{ flecha: ['f8', 'd8'] }] },
        { san: '', resumen: true, di: 'En resumen: Las negras se quedan con las columnas abiertas. La dama come en a4 y la torre en f5.' },
        { san: 'Qxe7', di: 'Blancas: la dama come el peón de e7.' },
        { san: 'Qa2+ Kc1', reto: true, di: '¡Jugada clave! El rey blanco salió al aire libre y ya no sabe dónde esconderse, mientras todas las piezas negras están cerca.' },
        { san: 'Qa1+ Kd2', reto: true, di: '¡Jugada clave! La dama va a la casilla a1 y da jaque. Lleva al mate: el rey rival ya no escapa (mate en 10). Blancas: el rey se aparta del ataque y va a d2.' },
        { san: 'Qxb2+ Ke3', reto: true, di: '¡Jugada clave! La dama come el peón de b2, da jaque y ataca al caballo. Lleva al mate: el rey rival ya no escapa (mate en 9). Blancas: el rey se aparta del ataque, va a e3 y defiende al caballo de d4.' },
        { san: 'Qf2+ Ke4', reto: true, di: '¡Jugada clave! La dama va a f2, da jaque y ataca al peón. Lleva al mate: el rey rival ya no escapa (mate en 7). Blancas: el rey se aparta del ataque y va a e4.' },
        { san: 'Rf4+ Kd5', di: 'Negras: la torre va a f4 y da jaque. Blancas: el rey se aparta del ataque y va a d5.' },
        { san: 'Rxd4+ Rxd4', di: 'Negras: la torre come el caballo de d4 y da jaque. Blancas: la torre recupera en d4.' },
        { san: 'Qxd4#', reto: true, di: '¡Jugada clave! La dama come en d4 y es jaque mate. Las negras llevaron su ataque hasta el final.' },
        { san: '', resumen: true, di: 'En resumen: El rey blanco sale a caminar entre jaques de dama y torres, hasta el mate.' },
      ],
      final: 'mate',
    },
    { tipo: 'premio', texto: '¡Ya conoces la Moderna! Dos alfiles en los lados y mucha paciencia.' },
  ],
};
