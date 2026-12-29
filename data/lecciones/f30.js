// Final 30: Dos peones contra torre solos. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f30",
  "numero": 30,
  "titulo": "Dos peones contra torre solos",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Dos peones contra torre solos",
      "texto": "Dos peones juntos y avanzados pueden más que una torre.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/P7/1P5k/8/8/7K/5r2 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Dos peones vecinos y muy adelantados.",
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
                "a8"
              ]
            },
            {
              "flecha": [
                "b5",
                "b8"
              ]
            },
            {
              "marcar": [
                "a6",
                "b5"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Avanza b6: se cuidan el uno al otro.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "b5",
                "b6"
              ]
            },
            {
              "marcar": [
                "a8",
                "b8"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "La torre sola no puede frenar a los dos.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "b5",
                "b6"
              ]
            },
            {
              "flecha": [
                "b6",
                "b7"
              ]
            },
            {
              "flecha": [
                "a6",
                "a7"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: avanza el que la torre no puede frenar.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "b5",
                "b6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f30-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/8/P7/1P5k/8/8/7K/5r2 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "a8"
          ]
        },
        "solucion": [
          "a8"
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
      "id": "f30-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/P7/1P5k/8/8/7K/5r2 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "b6 Rb1",
          "di": "Tu peón va a b6. La torre rival va a b1.",
          "hacer": [
            {
              "flecha": [
                "b5",
                "b6"
              ]
            }
          ]
        },
        {
          "san": "a7 Rb2+",
          "di": "Tu peón va a a7. La torre rival va a b2 y da jaque.",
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
          "san": "Kg1 Rb1+",
          "di": "Tu rey va a g1. La torre rival va a b1 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "h2",
                "g1"
              ]
            }
          ]
        },
        {
          "san": "Kf2 Ra1",
          "di": "Tu rey va a f2. La torre rival va a a1. Avanza el que la torre no puede frenar.",
          "hacer": [
            {
              "flecha": [
                "g1",
                "f2"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f30-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/P7/1P5k/8/8/7K/5r2 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
