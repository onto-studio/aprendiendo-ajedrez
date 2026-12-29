// Final 22: Cortar al rey en la fila. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f22",
  "numero": 22,
  "titulo": "Cortar al rey en la fila",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Cortar al rey en la fila",
      "texto": "La torre puede cerrar el paso al rey rival por toda una fila.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "7K/6R1/1k6/p7/8/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "hacer": [],
          "di": "Tú juegas con blancas. Jugando bien, esto se gana."
        },
        {
          "di": "La torre puede cerrar el paso al rey rival por toda una fila.",
          "hacer": []
        },
        {
          "di": "Primero corta al rey, después busca el peón.",
          "hacer": [
            {
              "flecha": [
                "g7",
                "g5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f22-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "7K/6R1/1k6/p7/8/8/8/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "g7",
        "destino": "g5",
        "solucion": [
          "g7g5"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu torre va a g5.",
        "pistas": {
          "no-cumple-objetivo": "Primero corta al rey, después busca el peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f22-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "7K/6R1/1k6/p7/8/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rg5 a4",
          "di": "Tu torre va a g5. Es la única que gana. El peón rival va a a4.",
          "hacer": [
            {
              "flecha": [
                "g7",
                "g5"
              ]
            }
          ]
        },
        {
          "san": "Kg7 a3",
          "di": "Tu rey va a g7. El peón rival va a a3.",
          "hacer": [
            {
              "flecha": [
                "h8",
                "g7"
              ]
            }
          ]
        },
        {
          "san": "Rg3 a2",
          "di": "Tu torre va a g3. El peón rival va a a2.",
          "hacer": [
            {
              "flecha": [
                "g5",
                "g3"
              ]
            }
          ]
        },
        {
          "san": "Ra3 Kb5",
          "di": "Tu torre va a a3. El rey rival va a b5. Primero corta al rey, después busca el peón.",
          "hacer": [
            {
              "flecha": [
                "g3",
                "a3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f22-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "7K/6R1/1k6/p7/8/8/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
