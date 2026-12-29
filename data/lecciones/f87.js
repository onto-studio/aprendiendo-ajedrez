// Final 87: Dos peones contra uno de torre. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f87",
  "numero": 87,
  "titulo": "Dos peones contra uno de torre",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Dos peones contra uno de torre",
      "texto": "Hay un orden para empujar y ganar un tiempo.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/7p/6k1/8/5K2/8/6PP/8 w - - 1 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Tu rey va delante de tus peones.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "g4",
                "h5",
                "h6"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Guarda jugadas de peón para ganar un tiempo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "g2",
                "g3"
              ]
            },
            {
              "flecha": [
                "h2",
                "h3"
              ]
            }
          ]
        },
        {
          "di": "Luego empujan juntos y uno corona.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "g2",
                "g8"
              ]
            },
            {
              "marcar": [
                "g8"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Recuerda: avanza el rey primero y guarda jugadas de peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f4",
                "g4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f87-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "6k1/7p/7K/6P1/8/8/7P/8 w - - 1 7",
        "objetivo": "llega",
        "pieza": "h2",
        "destino": "h3",
        "solucion": [
          "h2h3"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón va a h3.",
        "pistas": {
          "no-cumple-objetivo": "Avanza el rey primero y guarda jugadas de peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f87-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "7k/7p/7K/6P1/8/7P/8/8 w - - 1 8",
        "objetivo": "llega",
        "pieza": "h3",
        "destino": "h4",
        "solucion": [
          "h3h4"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón va a h4.",
        "pistas": {
          "no-cumple-objetivo": "Avanza el rey primero y guarda jugadas de peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f87-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "6k1/7p/7K/6P1/7P/8/8/8 w - - 1 9",
        "objetivo": "llega",
        "pieza": "h4",
        "destino": "h5",
        "solucion": [
          "h4h5"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón va a h5.",
        "pistas": {
          "no-cumple-objetivo": "Avanza el rey primero y guarda jugadas de peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f87-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/7p/6k1/8/5K2/8/6PP/8 w - - 1 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kg4 Kf6",
          "di": "Tu rey va a g4. El rey rival va a f6.",
          "hacer": [
            {
              "flecha": [
                "f4",
                "g4"
              ]
            }
          ]
        },
        {
          "san": "Kh5 Kg7",
          "di": "Tu rey va a h5. El rey rival va a g7.",
          "hacer": [
            {
              "flecha": [
                "g4",
                "h5"
              ]
            }
          ]
        },
        {
          "san": "g3 Kf7",
          "di": "Tu peón va a g3. El rey rival va a f7.",
          "hacer": [
            {
              "flecha": [
                "g2",
                "g3"
              ]
            }
          ]
        },
        {
          "san": "Kh6 Kg8",
          "di": "Tu rey va a h6. El rey rival va a g8.",
          "hacer": [
            {
              "flecha": [
                "h5",
                "h6"
              ]
            }
          ]
        },
        {
          "san": "g4 Kh8",
          "di": "Tu peón va a g4. El rey rival va a h8.",
          "hacer": [
            {
              "flecha": [
                "g3",
                "g4"
              ]
            }
          ]
        },
        {
          "san": "g5 Kg8",
          "di": "Tu peón va a g5. El rey rival va a g8.",
          "hacer": [
            {
              "flecha": [
                "g4",
                "g5"
              ]
            }
          ]
        },
        {
          "san": "h3 Kh8",
          "di": "Tu peón va a h3. Es la única que gana. El rey rival va a h8.",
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
          "san": "h4 Kg8",
          "di": "Tu peón va a h4. Es la única que gana. El rey rival va a g8.",
          "hacer": [
            {
              "flecha": [
                "h3",
                "h4"
              ]
            }
          ]
        },
        {
          "san": "h5 Kh8",
          "di": "Tu peón va a h5. Es la única que gana. El rey rival va a h8.",
          "hacer": [
            {
              "flecha": [
                "h4",
                "h5"
              ]
            }
          ]
        },
        {
          "san": "g6 hxg6",
          "di": "Tu peón va a g6. El peón rival come en g6. Avanza el rey primero y guarda jugadas de peón.",
          "hacer": [
            {
              "flecha": [
                "g5",
                "g6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f87-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/7p/6k1/8/5K2/8/6PP/8 w - - 1 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
