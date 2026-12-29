// Final 71: Rey cortado en la última fila. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f71",
  "numero": 71,
  "titulo": "Rey cortado en la última fila",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Rey cortado en la última fila",
      "texto": "Dos peones con el rey rival al fondo pueden ganar.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "6k1/1R6/5P1P/6K1/8/8/8/6r1 w - - 1 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Su rey está atrapado en la última fila.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "g8"
              ],
              "tipo": "x"
            },
            {
              "flecha": [
                "f6",
                "f8"
              ]
            },
            {
              "flecha": [
                "h6",
                "h8"
              ]
            }
          ]
        },
        {
          "di": "Tu rey camina para escapar de los jaques.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "f5",
                "e6",
                "d6",
                "d7",
                "d8",
                "e8"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Al final la torre tapa en e7 y un peón corona.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "b7",
                "e7"
              ]
            },
            {
              "flecha": [
                "f6",
                "f7"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: acerca tu rey para escapar de los jaques.",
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
                "f5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f71-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "6k1/1R6/5P1P/6K1/8/8/8/6r1 w - - 1 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "f8",
            "h8"
          ]
        },
        "solucion": [
          "f8"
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
      "id": "f71-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "6k1/1R6/5P1P/6K1/8/8/8/6r1 w - - 1 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kf5 Rf1+",
          "di": "Tu rey va a f5. La torre rival va a f1 y da jaque.",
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
          "san": "Ke6 Re1+",
          "di": "Tu rey va a e6. La torre rival va a e1 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "f5",
                "e6"
              ]
            }
          ]
        },
        {
          "san": "Kd6 Rd1+",
          "di": "Tu rey va a d6. La torre rival va a d1 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "e6",
                "d6"
              ]
            }
          ]
        },
        {
          "san": "Ke7 Re1+",
          "di": "Tu rey va a e7. La torre rival va a e1 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "d6",
                "e7"
              ]
            }
          ]
        },
        {
          "san": "Kd8 Rd1+",
          "di": "Tu rey va a d8. La torre rival va a d1 y da jaque.",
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
          "san": "Ke8 Re1+",
          "di": "Tu rey va a e8. La torre rival va a e1 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "d8",
                "e8"
              ]
            }
          ]
        },
        {
          "san": "Re7 Rf1",
          "di": "Tu torre va a e7. La torre rival va a f1.",
          "hacer": [
            {
              "flecha": [
                "b7",
                "e7"
              ]
            }
          ]
        },
        {
          "san": "f7+ Kh8",
          "di": "Tu peón va a f7 y da jaque. El rey rival va a h8.",
          "hacer": [
            {
              "flecha": [
                "f6",
                "f7"
              ]
            }
          ]
        },
        {
          "san": "Re6",
          "di": "Tu torre va a e6. Acerca tu rey para escapar de los jaques.",
          "hacer": [
            {
              "flecha": [
                "e7",
                "e6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f71-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "6k1/1R6/5P1P/6K1/8/8/8/6r1 w - - 1 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
