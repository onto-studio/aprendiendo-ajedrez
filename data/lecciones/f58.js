// Final 58: Sin distancia para los jaques. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f58",
  "numero": 58,
  "titulo": "Sin distancia para los jaques",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Sin distancia para los jaques",
      "texto": "Si la torre defensora está demasiado cerca, el peón central gana.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "1r6/R3K1k1/4P3/8/8/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Su torre está muy cerca de tu rey: casi no tiene sitio.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "b8",
                "e8"
              ]
            }
          ]
        },
        {
          "di": "Con Kd6 descubres un jaque de tu torre.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "e7",
                "d6"
              ]
            },
            {
              "flecha": [
                "a7",
                "g7"
              ]
            }
          ]
        },
        {
          "di": "Tu rey se acerca a su torre y el peón avanza.",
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
                "e8"
              ]
            },
            {
              "marcar": [
                "e8"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Recuerda: cada jugada cuenta: ve despacio y con cuidado.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e7",
                "d6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f58-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "1r6/R3K1k1/4P3/8/8/8/8/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "e7",
        "destino": "d6",
        "solucion": [
          "e7d6"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a d6 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Cada jugada cuenta: ve despacio y con cuidado.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f58-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "1r6/R3K1k1/4P3/8/8/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kd6+ Kf6",
          "di": "Tu rey va a d6 y da jaque. Es la única que gana. El rey rival va a f6.",
          "hacer": [
            {
              "flecha": [
                "e7",
                "d6"
              ]
            }
          ]
        },
        {
          "san": "Kd7 Kg7",
          "di": "Tu rey va a d7. El rey rival va a g7.",
          "hacer": [
            {
              "flecha": [
                "d6",
                "d7"
              ]
            }
          ]
        },
        {
          "san": "Ke7 Kg6",
          "di": "Tu rey va a e7. El rey rival va a g6.",
          "hacer": [
            {
              "flecha": [
                "d7",
                "e7"
              ]
            }
          ]
        },
        {
          "san": "Ra1 Rb7+",
          "di": "Tu torre va a a1. La torre rival va a b7 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "a7",
                "a1"
              ]
            }
          ]
        },
        {
          "san": "Kd8 Rb8+",
          "di": "Tu rey va a d8. La torre rival va a b8 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "e7",
                "d8"
              ]
            }
          ]
        },
        {
          "san": "Kc7 Rb2",
          "di": "Tu rey va a c7. La torre rival va a b2.",
          "hacer": [
            {
              "flecha": [
                "d8",
                "c7"
              ]
            }
          ]
        },
        {
          "san": "Re1 Rc2+",
          "di": "Tu torre va a e1. La torre rival va a c2 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "a1",
                "e1"
              ]
            }
          ]
        },
        {
          "san": "Kd7 Rd2+",
          "di": "Tu rey va a d7. La torre rival va a d2 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "c7",
                "d7"
              ]
            }
          ]
        },
        {
          "san": "Ke8 Ra2",
          "di": "Tu rey va a e8. La torre rival va a a2.",
          "hacer": [
            {
              "flecha": [
                "d7",
                "e8"
              ]
            }
          ]
        },
        {
          "san": "e7",
          "di": "Tu peón va a e7. Cada jugada cuenta: ve despacio y con cuidado.",
          "hacer": [
            {
              "flecha": [
                "e6",
                "e7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f58-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "1r6/R3K1k1/4P3/8/8/8/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
