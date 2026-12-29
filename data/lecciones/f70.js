// Final 70: Castigar un descuido. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f70",
  "numero": 70,
  "titulo": "Castigar un descuido",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Castigar un descuido",
      "texto": "Dos peones de caballo no siempre ganan.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/6p1/8/8/1R4pk/r7/6K1/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "hacer": [],
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas."
        },
        {
          "di": "Dos peones de caballo no siempre ganan.",
          "hacer": []
        },
        {
          "di": "Presiona con la torre y no regales la segunda fila.",
          "hacer": [
            {
              "flecha": [
                "b4",
                "b2"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f70-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/6p1/8/8/1R4pk/r7/6K1/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "b4",
        "destino": "b2",
        "solucion": [
          "b4b2"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a b2.",
        "pistas": {
          "no-cumple-objetivo": "Presiona con la torre y no regales la segunda fila.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f70-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/6p1/8/8/1R4pk/r7/6K1/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rb2 g3",
          "di": "Tu torre va a b2. Es la única que salva. El peón rival va a g3.",
          "hacer": [
            {
              "flecha": [
                "b4",
                "b2"
              ]
            }
          ]
        },
        {
          "san": "Rc2 g6",
          "di": "Tu torre va a c2. El peón rival va a g6.",
          "hacer": [
            {
              "flecha": [
                "b2",
                "c2"
              ]
            }
          ]
        },
        {
          "san": "Rb2 g5",
          "di": "Tu torre va a b2. El peón rival va a g5.",
          "hacer": [
            {
              "flecha": [
                "c2",
                "b2"
              ]
            }
          ]
        },
        {
          "san": "Rc2 g4",
          "di": "Tu torre va a c2. El peón rival va a g4. Presiona con la torre y no regales la segunda fila.",
          "hacer": [
            {
              "flecha": [
                "b2",
                "c2"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f70-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/6p1/8/8/1R4pk/r7/6K1/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
