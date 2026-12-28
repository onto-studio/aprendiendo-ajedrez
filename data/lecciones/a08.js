// Apertura 8: Defensa Caro-Kann (básica, con negras · peones centrales).
// Línea principal: 1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 5.Ng3 Bg6 6.h4 h6 7.Nf3 Nd7 8.h5 Bh7 9.Bd3 Bxd3 10.Qxd3 e6.
// Fuentes PGN de Eric (explorador): The Caro-Kann Starter Kit (variante Clásica, con la línea exacta hasta 10…e6 y siguiente 11.Bd2 Ngf6)
// y Combat the Caro-Kann with 3.exd5 (variante del Cambio). Las jugadas 3.e5 Bf5 4.Nf3 e6 5.Be2 Nd7 (Avance) también figuran
// en el Starter Kit. 3.Nc3 dxe4 4.Nxe4 Bf5 5.Ng3 Bg6 6.h4 h6 7.Nf3 Nd7 tienen cientos de líneas en las carpetas de la Caro-Kann.
// Stockfish (prof. 18): tras 10…e6 la posición está igualada (+0,3 para las blancas); 4…Bf5 es la mejor jugada (+0,26; 4…Nf6 da +0,34);
// en el ejercicio 2 Bh2 (equivale a ...Bh7) es la única jugada razonable.
// El niño lleva las negras (lado 'b'); los ejercicios usan la posición volteada (colores y filas invertidos) para que muevan las blancas.
// Las explicaciones son de Capi (originales, CC BY 4.0).

// Tras 4.Nxe4, con colores volteados: aquí Bf4 equivale al 4…Bf5 de las negras.
const ESPEJO_ANTES_DE_ALFIL = 'r1bqkbnr/ppp2ppp/8/3pn3/8/2P5/PP2PPPP/RNBQKBNR w KQkq - 0 4';
// Tras 8.h5, con colores volteados: aquí el alfil de g3 está atacado y se retira a h2 (en la partida, ...Bh7).
const ESPEJO_ANTES_DE_BH7 = 'r1bqkb1r/ppp2pp1/5nn1/3p4/7p/2P3BP/PP1NPPP1/R2QKBNR w KQkq - 0 8';

export default {
  id: 'a08',
  numero: 8,
  titulo: 'Defensa Caro-Kann',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Defensa Caro-Kann',
      texto: 'Sólida como una roca: primero sacas tu alfil y después cierras la puerta con e6.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a08-caro',
      titulo: 'Caro-Kann: variante Clásica',
      cabecera: 'Defensa Caro-Kann · variante Clásica 4.Nxe4 · Negras · peones centrales',
      lado: 'b',
      intro: 'Tú llevas las negras. La Caro-Kann es parecida a la Francesa, pero con una gran diferencia: aquí sacas el alfil de dama ANTES de cerrar tu cadena de peones. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 c6',
          di: 'Las blancas abren con e4. Tú contestas c6: un peón que prepara d5 y lo protegerá desde atrás. Es una jugada discreta, pero muy firme.',
          hacer: [{ marcar: ['c6'], tipo: 'zona' }, { flecha: ['c6', 'd5'] }],
        },
        {
          san: 'd4 d5',
          di: 'Las blancas toman el centro con d4 y tú plantas d5, apoyado por el peón de c6. Ahora tu peón de d5 ataca el de e4 y la tensión empieza.',
          hacer: [{ marcar: ['c6', 'd5'], tipo: 'sol' }, { flecha: ['d5', 'e4'] }],
          variantes: [
            {
              nombre: '¿Y si 3.e5? (Avance)',
              san: 'e5 Bf5 Nf3 e6 Be2 Nd7',
              di: 'Las blancas avanzan y ganan espacio. Sin problema: tu alfil sale a f5 ANTES de cerrar con e6, así no se queda encerrado. Después sacas el caballo a d7.',
            },
            {
              nombre: '¿Y si 3.exd5? (Cambio)',
              san: 'exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4',
              di: 'Cambian peones y el centro queda simétrico. Tú sacas piezas con calma: caballo a c6, caballo a f6 y alfil a g4, vigilando la casilla f3. Partida igualada.',
            },
          ],
        },
        {
          san: 'Nc3 dxe4',
          di: 'Nc3 defiende e4. Tú lo capturas con dxe4: cambias tu peón de d5 por el de e4 y tu alfil de c8 queda con el camino libre. Esta es la idea de la Caro-Kann.',
          hacer: [{ marcar: ['c8'], tipo: 'luz' }, { flecha: ['d5', 'e4'] }],
        },
        {
          san: 'Nxe4 Bf5',
          di: 'Las blancas recuperan el peón con el caballo. Tú sacas el alfil de c8 a f5, fuera de la cadena de peones y atacando el caballo. ¡Esa es la gran diferencia con la Francesa!',
          hacer: [{ flecha: ['c8', 'f5'] }, { flecha: ['f5', 'e4'] }],
        },
        {
          san: 'Ng3 Bg6',
          di: 'El caballo se retira a g3 y ataca tu alfil. Tú lo pones en g6: sigue activo, vigilando la diagonal que llega hasta e4 y d3, y a salvo por ahora.',
          hacer: [{ flecha: ['g3', 'f5'] }, { marcar: ['g6'], tipo: 'luz' }],
        },
        {
          san: 'h4 h6',
          di: 'h4 amenaza con h5, que atacaría tu alfil de g6. Con h6 dejas libre la casilla de h7: así, tu alfil tendrá adónde retirarse. Una jugadita pequeña pero muy útil.',
          hacer: [{ flecha: ['h4', 'h5'] }, { marcar: ['h7'], tipo: 'luz' }],
        },
        {
          san: 'Nf3 Nd7',
          di: 'Tras Nf3 las blancas desarrollan su caballo. Tú sacas el caballo de b8 a d7 y no a f6: si cambian en f6, recapturas con el otro caballo y tus peones no se estropean.',
          hacer: [{ marcar: ['d7'], tipo: 'sol' }],
        },
        {
          san: 'h5 Bh7',
          di: 'Ahora sí: h5 ataca tu alfil. Gracias a h6 ya tiene refugio. Bh7 lo retira y sigue vigilando la diagonal hacia e4 y d3. No perdiste nada, ¡ya lo habías previsto!',
          hacer: [{ flecha: ['h5', 'g6'] }, { marcar: ['h7'], tipo: 'luz' }],
        },
        {
          san: 'Bd3 Bxd3',
          di: 'Las blancas ofrecen cambio de alfiles y tú aceptas: cambias tu alfil activo por el blanco, y recapturan con la dama. Menos piezas rivales, menos peligros: tu posición queda firme.',
          hacer: [{ marcar: ['d3'], tipo: 'objetivo' }],
        },
        {
          san: 'Qxd3 e6',
          di: 'Ya cambiaste ese alfil, así que puedes cerrar con e6: abre la diagonal de tu alfil de f8 y apoya el centro. Posición igualada, sólida y fácil de jugar.',
          hacer: [{ marcar: ['e6'], tipo: 'zona' }, { marcar: ['f8'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a08-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: ESPEJO_ANTES_DE_ALFIL,
        objetivo: 'llega', pieza: 'c1', destino: 'f4', solucion: ['c1f4'],
        enunciado: 'La Caro-Kann al revés. Antes de cerrar con un peón, saca tu alfil de c1: ¡llévalo a f4!',
        explicacion: 'Bf4: tu alfil sale fuera de la cadena de peones y ataca al caballo. Con las negras sería ...Bf5.',
        pistas: { 'no-cumple-objetivo': 'Tu alfil de c1 recorre la diagonal hasta f4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a08-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: ESPEJO_ANTES_DE_BH7,
        objetivo: 'llega', pieza: 'g3', destino: 'h2', solucion: ['g3h2'],
        enunciado: 'Un peón rival amenaza tu alfil de g3. Retíralo a un lugar seguro: ¡a h2!',
        explicacion: 'Bh2 salva el alfil y mantiene la diagonal abierta. Con las negras sería ...Bh7, posible gracias a ...h6.',
        pistas: { 'no-cumple-objetivo': 'Tu alfil de g3 retrocede una casilla en diagonal.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: 'r2qkbnr/pp1n1pp1/2p1p2p/7P/3P4/3Q1NN1/PPP2PP1/R1B1K2R w KQkq - 0 11',
      modo: 'suelta',
      pasos: [
        { di: 'Ya salió la apertura. ¿Y ahora qué? Estos son los planes del medio juego.', hacer: [] },
        { di: 'Después de e6 completa el desarrollo con Ngf6 y Qc7, y piensa en enrocar.', hacer: [{ limpiar: true }, { flecha: ['g8', 'f6'] }] },
        { di: 'Golpea el centro con c5 cuando tus piezas estén listas.', hacer: [{ limpiar: true }, { flecha: ['c6', 'c5'] }] },
        { di: 'El peón blanco de h5 gana espacio, pero en el final puede quedar débil.', hacer: [{ limpiar: true }, { marcar: ['h5'], tipo: 'zona' }] },
        { di: 'Las blancas quieren un caballo en e5 y atacar. Cambiarlo baja la presión.', hacer: [{ limpiar: true }, { marcar: ['e5'], tipo: 'zona' }] },
      ],
    },
    // Partida modelo tomada de los PGN de la carpeta de ajedrez (solo jugadas); comentarios propios, revisada con Stockfish.
    {
      tipo: 'linea',
      modelo: true,
      id: 'a08-modelo',
      titulo: 'Partida modelo: sólido primero, activo después',
      cabecera: 'Lanka – Kasparov, 1977 · Negras',
      lado: 'b',
      intro: 'Kasparov lleva las negras. La Caro-Kann da una posición sin debilidades; cuando las piezas blancas se aflojan, llega el contraataque.',
      pasos: [
        { san: 'e4 c6', di: 'Blancas: el peón avanza a e4 y pelea por el centro. Negras: el peón avanza a c6.' },
        { san: 'd4 d5', di: 'Blancas: el peón avanza a d4 y pelea por el centro. Negras: el peón avanza a d5, pelea por el centro y ataca al peón de e4.', hacer: [{ flecha: ['d5', 'e4'] }] },
        { san: 'Nc3 dxe4', di: 'Blancas: el caballo sale a c3 y defiende al peón de e4. Negras: el peón come el peón de e4.' },
        { san: 'Nxe4 Bf5', di: 'Blancas: el caballo recupera en e4. Negras: el alfil sale a f5 y ataca al caballo de e4.', hacer: [{ flecha: ['f5', 'e4'] }] },
        { san: 'Ng3 Bg6', di: 'Blancas: el caballo se aparta del ataque, va a g3 y ataca al alfil de f5. Negras: el alfil se aparta del ataque y va a g6.' },
        { san: 'h4 h6', di: 'Blancas: el peón avanza a h4. Negras: el peón avanza a h6.' },
        { san: 'Nf3 Nd7', di: 'Blancas: el caballo sale a f3 y defiende al peón de d4. Negras: el caballo sale a d7: una pieza más en juego.' },
        { san: 'h5 Bh7', di: 'Blancas: el peón avanza a h5 y ataca al alfil de g6. Negras: el alfil se aparta del ataque y va a h7.' },
        { san: 'Bd3 Bxd3', di: 'Blancas: el alfil sale a d3: una pieza más en juego. Negras: el alfil come el alfil de d3.' },
        { san: 'Qxd3 e6', di: 'Blancas: la dama recupera en d3. Negras: el peón avanza a e6.' },
        { san: 'Bd2 Ngf6', di: 'Blancas: el alfil sale a d2: una pieza más en juego. Negras: el caballo sale a f6: una pieza más en juego.' },
        { san: '', resumen: true, di: 'En resumen: Las negras sacan su alfil, lo cambian y juegan e6. Todo queda firme y sin problemas de desarrollo.' },
        { san: 'Qe2 Qc7', di: 'Blancas: la dama va a e2 y clava al peón: no puede moverse sin dejar a su rey en jaque. Negras: la dama va a c7.' },
        { san: 'c4 Bd6', di: 'Blancas: el peón avanza a c4. Negras: el alfil sale a d6: una pieza más en juego.' },
        { san: 'Nf5 O-O', di: 'Blancas: el caballo va a f5 y ataca al peón de g7. Negras: enrocan, el rey queda a salvo y defiende al peón de g7.' },
        { san: 'Nxd6 Qxd6', di: 'Blancas: el caballo come el alfil de d6. Negras: la dama recupera en d6.' },
        { san: 'Rh4 b5', di: 'Blancas: la torre va a h4 y defiende al peón de d4. Negras: el peón avanza a b5.' },
        { san: 'Kf1', di: 'Blancas: el rey va a f1.' },
        { san: '', resumen: true, di: 'En resumen: Alfil a d6, enroque y b5: las negras cambian piezas y ganan espacio en el flanco de dama.' },
        { san: 'bxc4 Qxc4', di: 'Negras: el peón come el peón de c4. Blancas: la dama recupera en c4.' },
        { san: 'Qd5 Qe2', di: 'Las negras ofrecen cambiar damas porque en el final el peón blanco de h5 queda muy débil.' },
        { san: 'Qb5 b3', di: 'Negras: la dama va a b5 y ataca al peón de b2. Blancas: el peón avanza a b3.' },
        { san: 'a5 Ne5', di: 'Negras: el peón avanza a la casilla a5. Blancas: el caballo va a e5.' },
        { san: 'a4 Rh3', di: 'Negras: el peón avanza a la casilla a4. Blancas: la torre va a h3 y defiende al peón de b3.' },
        { san: 'Rfd8', di: 'Negras: la torre va a d8, sin peones que la tapen y defiende al caballo de d7.' },
        { san: '', resumen: true, di: 'En resumen: La dama va a b5 y el peón a sube hasta a4. Las negras presionan el lado donde el rey blanco quedó.' },
        { san: 'Qxb5 cxb5', di: 'Blancas: la dama come la dama de b5 y ataca al peón de c6. Negras: el peón recupera en b5.' },
        { san: 'Nc6 Re8', di: 'Las blancas se activan con Nc6, pero eso dura poco: sus peones de d4 y h5 son débiles y las negras mandan en la casilla d5.' },
        { san: 'bxa4 bxa4', di: 'Blancas: el peón come el peón de a4 y ataca al peón de b5. Negras: el peón recupera en a4.' },
        { san: 'Rc1 Nb6', di: 'Blancas: la torre va a c1, sin peones que la tapen. Negras: el caballo va a b6.' },
        { san: 'Ne5', di: 'Blancas: el caballo va a e5.' },
        { san: '', resumen: true, di: 'En resumen: Se cambian las damas y la torre entra en el juego. Las negras tienen mejores casillas para sus caballos.' },
        { san: 'Rec8 Rb1', di: 'Negras: la torre va a c8, sin peones que la tapen. Blancas: la torre va a b1, sin peones que la tapen y ataca al caballo de b6.', hacer: [{ flecha: ['b1', 'b6'] }] },
        { san: 'Nc4 Be1', di: 'Negras: el caballo se aparta del ataque, va a c4 y ataca al alfil de d2. Blancas: el alfil se aparta del ataque y va a e1.' },
        { san: 'Nd5 Rb7', di: 'Negras: el caballo va a d5. Blancas: la torre va a b7.' },
        { san: 'Nd6 Rb2', di: 'Negras: el caballo va a d6 y ataca a la torre de b7. Blancas: la torre se aparta del ataque y va a b2.' },
        { san: 'Rab8 Rxb8', di: 'Negras: la torre va a b8, sin peones que la tapen y ataca a la torre de b2. Blancas: la torre come la torre de b8 y clava a la torre: no puede moverse sin dejar a su rey en jaque. Ojo: según la computadora, las negras tenían algo mejor: la torre va a c1.' },
        { san: 'Rxb8 Nd7', di: 'Aquí las blancas cometen el error decisivo: el caballo se va a d7 y las negras pueden aprovecharlo. Ojo: según la computadora, las blancas tenían algo mejor: la torre va a a3.', hacer: [{ flecha: ['d7', 'b8'] }] },
        { san: 'Rb1 Ra3', reto: true, di: '¡Jugada clave! La torre se aparta del ataque, va a b1 y clava al alfil: no puede moverse sin dejar a su rey en jaque. Al final sales ganando material. Blancas: la torre va a la casilla a3 y ataca al peón de a4.', hacer: [{ flecha: ['a3', 'a4'] }] },
        { san: 'Nc4 Rd3', reto: true, di: '¡El triunfo de los caballos negros! Bien colocados y apoyándose, valen más que las piezas blancas.' },
        { san: 'Ra1 g3', di: 'Negras: la torre va a la casilla a1 y ataca al peón de a2. Blancas: el peón avanza a g3.' },
        { san: 'Rxa2 Nc5', di: 'Negras: la torre come el peón de a2. Blancas: el caballo va a c5.' },
        { san: 'a3', di: 'Negras: el peón avanza a la casilla a3.' },
        { san: '', resumen: true, di: 'En resumen: El alfil blanco queda atado, la torre entra por b1 y a2, y el peón a avanza a a3. Ese peón pasado gana.' },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la Caro-Kann! Alfil fuera primero, cadena de peones después.' },
  ],
};
