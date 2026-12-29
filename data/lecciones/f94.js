// Final 94: Torre y alfil contra torre. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f94",
  "numero": 94,
  "titulo": "Torre y alfil contra torre",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Torre y alfil contra torre",
      "texto": "Con el rey rival en la orilla se puede ganar.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "3k4/4r3/3K4/3B4/8/8/8/5R2 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Su rey está en la orilla y el tuyo enfrente.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "c7",
                "d7"
              ],
              "tipo": "x"
            },
            {
              "flecha": [
                "d6",
                "d7"
              ]
            }
          ]
        },
        {
          "di": "Jaque en f8: su torre tiene que taparlo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f1",
                "f8"
              ]
            },
            {
              "mover": [
                "e7",
                "e8"
              ]
            }
          ]
        },
        {
          "di": "Vuelve a f7 y amenaza desde otro lado.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f1",
                "f8"
              ]
            },
            {
              "mover": [
                "e7",
                "e8"
              ]
            },
            {
              "mover": [
                "f8",
                "f7"
              ]
            },
            {
              "flecha": [
                "f7",
                "d7"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: da jaques y amenaza mate hasta separar la torre.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f1",
                "f8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f94-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "3k4/4r3/3K4/3B4/8/8/8/5R2 w - - 0 1",
        "objetivo": "llega",
        "pieza": "f1",
        "destino": "f8",
        "solucion": [
          "f1f8"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu torre va a f8 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Da jaques y amenaza mate hasta separar la torre.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f94-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "3k4/1R6/3KB3/8/8/3r4/8/8 w - - 12 7",
        "objetivo": "llega",
        "pieza": "e6",
        "destino": "d5",
        "solucion": [
          "e6d5"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu alfil va a d5.",
        "pistas": {
          "no-cumple-objetivo": "Da jaques y amenaza mate hasta separar la torre.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f94-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "3k4/4r3/3K4/3B4/8/8/8/5R2 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rf8+ Re8",
          "di": "Tu torre va a f8 y da jaque. Es la única que gana. La torre rival va a e8.",
          "hacer": [
            {
              "flecha": [
                "f1",
                "f8"
              ]
            }
          ]
        },
        {
          "san": "Rf7 Re2",
          "di": "Tu torre va a f7. La torre rival va a e2.",
          "hacer": [
            {
              "flecha": [
                "f8",
                "f7"
              ]
            }
          ]
        },
        {
          "san": "Rh7 Re1",
          "di": "Tu torre va a h7. La torre rival va a e1.",
          "hacer": [
            {
              "flecha": [
                "f7",
                "h7"
              ]
            }
          ]
        },
        {
          "san": "Rb7 Rc1",
          "di": "Tu torre va a b7. La torre rival va a c1.",
          "hacer": [
            {
              "flecha": [
                "h7",
                "b7"
              ]
            }
          ]
        },
        {
          "san": "Bb3 Rc3",
          "di": "Tu alfil va a b3. La torre rival va a c3.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "b3"
              ]
            }
          ]
        },
        {
          "san": "Be6 Rd3+",
          "di": "Tu alfil va a e6. La torre rival va a d3 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "b3",
                "e6"
              ]
            }
          ]
        },
        {
          "san": "Bd5 Rc3",
          "di": "Tu alfil va a d5. Es la única que gana. La torre rival va a c3.",
          "hacer": [
            {
              "flecha": [
                "e6",
                "d5"
              ]
            }
          ]
        },
        {
          "san": "Rd7+ Kc8",
          "di": "Tu torre va a d7 y da jaque. El rey rival va a c8.",
          "hacer": [
            {
              "flecha": [
                "b7",
                "d7"
              ]
            }
          ]
        },
        {
          "san": "Rh7 Kb8",
          "di": "Tu torre va a h7. El rey rival va a b8.",
          "hacer": [
            {
              "flecha": [
                "d7",
                "h7"
              ]
            }
          ]
        },
        {
          "san": "Rb7+ Kc8",
          "di": "Tu torre va a b7 y da jaque. El rey rival va a c8. Da jaques y amenaza mate hasta separar la torre.",
          "hacer": [
            {
              "flecha": [
                "h7",
                "b7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f94-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "3k4/4r3/3K4/3B4/8/8/8/5R2 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
