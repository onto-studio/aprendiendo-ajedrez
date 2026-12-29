// Final 15: La casilla tonta del caballo. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f15",
  "numero": 15,
  "titulo": "La casilla tonta del caballo",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "La casilla tonta del caballo",
      "texto": "Desde la casilla b7 (o g7) el caballo casi no puede ayudar.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "3k4/1n6/8/P7/8/8/7K/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Desde b7 el caballo tiene muy pocas salidas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "a5",
                "c5",
                "d6"
              ],
              "tipo": "zona"
            },
            {
              "marcar": [
                "b7"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "El peón a a6 lo ataca y lo obliga a moverse tarde.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "a5",
                "a6"
              ]
            },
            {
              "flecha": [
                "a6",
                "b7"
              ]
            }
          ]
        },
        {
          "di": "El caballo no alcanza: el peón llega a a8.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a5",
                "a8"
              ]
            },
            {
              "marcar": [
                "a8"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Recuerda: avanza el peón: el caballo no llega a tiempo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a5",
                "a6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f15-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "3k4/1n6/8/P7/8/8/7K/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "a5",
        "destino": "a6",
        "solucion": [
          "a5a6"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón va a a6.",
        "pistas": {
          "no-cumple-objetivo": "Avanza el peón: el caballo no llega a tiempo.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f15-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "2k5/1n6/P7/8/8/8/7K/8 w - - 1 2",
        "objetivo": "llega",
        "pieza": "a6",
        "destino": "a7",
        "solucion": [
          "a6a7"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón va a a7.",
        "pistas": {
          "no-cumple-objetivo": "Avanza el peón: el caballo no llega a tiempo.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f15-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "3k4/1n6/8/P7/8/8/7K/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "a6 Kc8",
          "di": "Tu peón va a a6. Es la única que gana. El rey rival va a c8.",
          "hacer": [
            {
              "flecha": [
                "a5",
                "a6"
              ]
            }
          ]
        },
        {
          "san": "a7 Nc5",
          "di": "Tu peón va a a7. Es la única que gana. El caballo rival va a c5.",
          "hacer": [
            {
              "flecha": [
                "a6",
                "a7"
              ]
            }
          ]
        },
        {
          "san": "a8=Q+ Kc7",
          "di": "Tu peón corona en a8 y da jaque. Es la única que gana. El rey rival va a c7.",
          "hacer": [
            {
              "flecha": [
                "a7",
                "a8"
              ]
            }
          ]
        },
        {
          "san": "Qd5 Nd7",
          "di": "Tu dama va a d5. El caballo rival va a d7. Avanza el peón: el caballo no llega a tiempo.",
          "hacer": [
            {
              "flecha": [
                "a8",
                "d5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f15-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "3k4/1n6/8/P7/8/8/7K/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
