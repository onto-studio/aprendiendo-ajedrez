// Final 72: Peón de alfil en quinta. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f72",
  "numero": 72,
  "titulo": "Peón de alfil en quinta",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peón de alfil en quinta",
      "texto": "Con peones de alfil y torre lo importante es cómo avanzan.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "6k1/1R6/7P/5PK1/8/8/8/6r1 w - - 1 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Tus peones amenazan avanzar a f6 y h7.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f5",
                "f6"
              ]
            },
            {
              "flecha": [
                "h6",
                "h7"
              ]
            }
          ]
        },
        {
          "di": "Tu rey va a f6.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "g5",
                "f6"
              ]
            },
            {
              "mover": [
                "g1",
                "h1"
              ]
            }
          ]
        },
        {
          "di": "Con jaque en g7 el rey se acomoda y los peones siguen.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "g5",
                "f6"
              ]
            },
            {
              "mover": [
                "g1",
                "h1"
              ]
            },
            {
              "mover": [
                "b7",
                "g7"
              ]
            },
            {
              "mover": [
                "g8",
                "f8"
              ]
            },
            {
              "mover": [
                "f6",
                "g6"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: avanza el peón de alfil en el momento justo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "g5",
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
        "id": "f72-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "5k2/6RK/5P1P/8/8/8/5r2/8 w - - 3 8",
        "objetivo": "llega",
        "pieza": "h7",
        "destino": "g6",
        "solucion": [
          "h7g6"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a g6.",
        "pistas": {
          "no-cumple-objetivo": "Avanza el peón de alfil en el momento justo.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f72-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "6k1/1R6/7P/5PK1/8/8/8/6r1 w - - 1 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kf6 Rh1",
          "di": "Tu rey va a f6. La torre rival va a h1.",
          "hacer": [
            {
              "flecha": [
                "g5",
                "f6"
              ]
            }
          ]
        },
        {
          "san": "Rg7+ Kf8",
          "di": "Tu torre va a g7 y da jaque. El rey rival va a f8.",
          "hacer": [
            {
              "flecha": [
                "b7",
                "g7"
              ]
            }
          ]
        },
        {
          "san": "Kg6 Rg1+",
          "di": "Tu rey va a g6. La torre rival va a g1 y da jaque.",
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
          "san": "Kh7 Rf1",
          "di": "Tu rey va a h7. La torre rival va a f1.",
          "hacer": [
            {
              "flecha": [
                "g6",
                "h7"
              ]
            }
          ]
        },
        {
          "san": "Ra7 Rg1",
          "di": "Tu torre va a a7. La torre rival va a g1.",
          "hacer": [
            {
              "flecha": [
                "g7",
                "a7"
              ]
            }
          ]
        },
        {
          "san": "f6 Rg2",
          "di": "Tu peón va a f6. La torre rival va a g2.",
          "hacer": [
            {
              "flecha": [
                "f5",
                "f6"
              ]
            }
          ]
        },
        {
          "san": "Rg7 Rf2",
          "di": "Tu torre va a g7. La torre rival va a f2.",
          "hacer": [
            {
              "flecha": [
                "a7",
                "g7"
              ]
            }
          ]
        },
        {
          "san": "Kg6",
          "di": "Tu rey va a g6. Es la única que gana. Avanza el peón de alfil en el momento justo.",
          "hacer": [
            {
              "flecha": [
                "h7",
                "g6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f72-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "6k1/1R6/7P/5PK1/8/8/8/6r1 w - - 1 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
