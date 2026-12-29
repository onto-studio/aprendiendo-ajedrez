// Final 85: Peón pasado de alfil. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f85",
  "numero": 85,
  "titulo": "Peón pasado de alfil",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peón pasado de alfil",
      "texto": "Cuando el pasado está junto a los trabados hay detalles finos.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "5k2/5P1p/4K3/8/8/8/7P/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Tu peón f7 encierra a su rey en la última fila.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "f8"
              ],
              "tipo": "x"
            },
            {
              "flecha": [
                "f7",
                "f8"
              ]
            }
          ]
        },
        {
          "di": "No muevas h2 todavía: primero el rey.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "e6",
                "f6"
              ]
            },
            {
              "mover": [
                "h7",
                "h5"
              ]
            },
            {
              "mover": [
                "h2",
                "h3"
              ]
            },
            {
              "mover": [
                "h5",
                "h4"
              ]
            }
          ]
        },
        {
          "di": "Con tu rey en g6 y g7 lo dejas sin casillas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "g6",
                "g7"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: no muevas el peón de torre antes de tiempo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e6",
                "f6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f85-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "5k2/5P1p/4K3/8/8/8/7P/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "e6",
        "destino": "f6",
        "solucion": [
          "e6f6"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a f6.",
        "pistas": {
          "no-cumple-objetivo": "No muevas el peón de torre antes de tiempo.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f85-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/4kP2/6K1/8/7p/7P/8/8 w - - 2 4",
        "objetivo": "llega",
        "pieza": "g6",
        "destino": "g7",
        "solucion": [
          "g6g7"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a g7.",
        "pistas": {
          "no-cumple-objetivo": "No muevas el peón de torre antes de tiempo.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f85-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "5k2/5P1p/4K3/8/8/8/7P/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kf6 h5",
          "di": "Tu rey va a f6. Es la única que gana. El peón rival va a h5.",
          "hacer": [
            {
              "flecha": [
                "e6",
                "f6"
              ]
            }
          ]
        },
        {
          "san": "h3 h4",
          "di": "Tu peón va a h3. El peón rival va a h4.",
          "hacer": [
            {
              "flecha": [
                "h2",
                "h3"
              ]
            }
          ]
        },
        {
          "san": "Kg6 Ke7",
          "di": "Tu rey va a g6. El rey rival va a e7.",
          "hacer": [
            {
              "flecha": [
                "f6",
                "g6"
              ]
            }
          ]
        },
        {
          "san": "Kg7 Kd6",
          "di": "Tu rey va a g7. Es la única que gana. El rey rival va a d6. No muevas el peón de torre antes de tiempo.",
          "hacer": [
            {
              "flecha": [
                "g6",
                "g7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f85-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "5k2/5P1p/4K3/8/8/8/7P/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
