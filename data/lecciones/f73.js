// Final 73: La defensa cuando no están avanzados. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f73",
  "numero": 73,
  "titulo": "La defensa cuando no están avanzados",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "La defensa cuando no están avanzados",
      "texto": "Si tu rival no está arrinconado, puede defenderse.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/6k1/R7/1r5P/5PK1/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su rey está delante de tus peones.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "g7",
                "g6"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Y su torre los ataca por la fila 5.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:b5-h5",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Puedes mejorar tu torre, pero si él no se equivoca son tablas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a6",
                "g6"
              ]
            },
            {
              "flecha": [
                "a6",
                "c6"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: con calma y sin adelantar peones antes de tiempo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a6",
                "g6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f73-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/6k1/R7/1r5P/5PK1/8/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "h8"
          ]
        },
        "solucion": [
          "h8"
        ],
        "enunciado": "Toca la casilla donde quiere coronar el peón más avanzado.",
        "explicacion": "Esa es la casilla que hay que alcanzar o vigilar.",
        "pistas": {
          "toca-otra": "Mira bien el tablero y prueba otra casilla."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f73-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/6k1/R7/1r5P/5PK1/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rg6+ Kf7",
          "di": "Tu torre va a g6 y da jaque. El rey rival va a f7.",
          "hacer": [
            {
              "flecha": [
                "a6",
                "g6"
              ]
            }
          ]
        },
        {
          "san": "Rg5 Rb1",
          "di": "Tu torre va a g5. La torre rival va a b1.",
          "hacer": [
            {
              "flecha": [
                "g6",
                "g5"
              ]
            }
          ]
        },
        {
          "san": "Rc5 Kf6",
          "di": "Tu torre va a c5. El rey rival va a f6.",
          "hacer": [
            {
              "flecha": [
                "g5",
                "c5"
              ]
            }
          ]
        },
        {
          "san": "Rc6+ Kg7",
          "di": "Tu torre va a c6 y da jaque. El rey rival va a g7.",
          "hacer": [
            {
              "flecha": [
                "c5",
                "c6"
              ]
            }
          ]
        },
        {
          "san": "Kg5 Rg1+",
          "di": "Tu rey va a g5. La torre rival va a g1 y da jaque.",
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
          "san": "Kf5 Ra1",
          "di": "Tu rey va a f5. La torre rival va a a1.",
          "hacer": [
            {
              "flecha": [
                "g5",
                "f5"
              ]
            }
          ]
        },
        {
          "san": "Rc7+ Kh6",
          "di": "Tu torre va a c7 y da jaque. El rey rival va a h6.",
          "hacer": [
            {
              "flecha": [
                "c6",
                "c7"
              ]
            }
          ]
        },
        {
          "san": "Re7 Rb1",
          "di": "Tu torre va a e7. La torre rival va a b1.",
          "hacer": [
            {
              "flecha": [
                "c7",
                "e7"
              ]
            }
          ]
        },
        {
          "san": "Re8 Kg7",
          "di": "Tu torre va a e8. El rey rival va a g7.",
          "hacer": [
            {
              "flecha": [
                "e7",
                "e8"
              ]
            }
          ]
        },
        {
          "san": "Re5 Ra1",
          "di": "Tu torre va a e5. La torre rival va a a1. Con calma y sin adelantar peones antes de tiempo.",
          "hacer": [
            {
              "flecha": [
                "e8",
                "e5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f73-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/6k1/R7/1r5P/5PK1/8/8/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
