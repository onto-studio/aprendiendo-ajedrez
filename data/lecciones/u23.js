// Unidad: encerrar al rey con la torre, ayudar con el rey y dar mate.
// Posiciones comprobadas con python-chess y la tabla de finales de Lichess. Textos de Capi originales (CC BY 4.0).

export default {
  "id": "u23",
  "numero": 17,
  "titulo": "El mate con una torre",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Una sola torre",
      "texto": "La torre hace una pared y tu rey empuja. Entre los dos dan mate.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/8/3k4/8/8/4K3/7R w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "La torre sube a h4: hace una pared en toda la fila 4.",
          "hacer": [
            {
              "mover": [
                "h1",
                "h4"
              ]
            },
            {
              "marcar": "fila:4",
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "El rey negro no puede cruzarla: su caja son las filas 5 a 8.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h1",
                "h4"
              ]
            },
            {
              "marcar": [
                "a4",
                "b4",
                "c4",
                "d4",
                "e4",
                "f4",
                "g4",
                "h4"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Ahora camina tu rey: hay que ponerlo frente al suyo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h1",
                "h4"
              ]
            },
            {
              "flecha": [
                "e2",
                "d3"
              ]
            }
          ]
        },
        {
          "di": "Con los reyes frente a frente, la torre da jaque y la caja se achica.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h1",
                "h4"
              ]
            },
            {
              "mover": [
                "e2",
                "d3"
              ]
            },
            {
              "mover": [
                "h4",
                "h5"
              ]
            },
            {
              "marcar": "fila:5",
              "tipo": "luz"
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "u23-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/3k4/8/8/4K3/7R w - - 0 1",
        "objetivo": "llega",
        "solucion": [
          "h1h4"
        ],
        "enunciado": "Haz la pared: pon la torre en h4.",
        "explicacion": "El rey negro ya no puede bajar.",
        "pieza": "h1",
        "destino": "h4",
        "pistas": {
          "no-cumple-objetivo": "Sube la torre por la columna h hasta la fila 4.",
          "pieza-no-corresponde": "Sube la torre por la columna h hasta la fila 4."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "u23-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "3k4/8/3K4/8/8/8/8/4R3 w - - 0 1",
        "objetivo": "llega",
        "solucion": [
          "d6c6"
        ],
        "enunciado": "Lleva tu rey a c6. Verás que al suyo le queda una sola salida.",
        "explicacion": "Si va a c8, la torre da mate en e8.",
        "pieza": "d6",
        "destino": "c6",
        "pistas": {
          "no-cumple-objetivo": "El rey da un paso de lado, hacia c6.",
          "pieza-no-corresponde": "El rey da un paso de lado, hacia c6."
        }
      }
    },
    {
      "tipo": "desafio",
      "titulo": "El remate",
      "ejercicios": [
        {
          "id": "u23-e3",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "4k3/6R1/4K3/8/8/8/8/8 w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "g7g8"
          ],
          "enunciado": "Da mate en la última fila.",
          "explicacion": "Tu rey tapa la fila 7 y la torre cierra la 8.",
          "pistas": {
            "no-cumple-objetivo": "La torre tiene que llegar a la fila 8."
          }
        },
        {
          "id": "u23-e4",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "8/8/8/k1K5/8/8/8/1R6 w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "b1a1"
          ],
          "enunciado": "Da mate en la orilla izquierda.",
          "explicacion": "El rey estaba en la orilla y tu rey le quitaba la columna b.",
          "pistas": {
            "no-cumple-objetivo": "Busca un jaque por la columna a."
          }
        },
        {
          "id": "u23-e5",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "8/8/6R1/8/8/3K4/8/3k4 w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "g6g1"
          ],
          "enunciado": "Ahora el mate es abajo.",
          "explicacion": "La pared del tablero también sirve abajo.",
          "pistas": {
            "no-cumple-objetivo": "Busca un jaque por la fila 1."
          }
        },
        {
          "id": "u23-e6",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "8/8/5R2/8/8/5K1k/8/8 w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "f6h6"
          ],
          "enunciado": "Mate en la orilla derecha.",
          "explicacion": "Los reyes frente a frente y jaque por el lado.",
          "pistas": {
            "no-cumple-objetivo": "Busca un jaque por la columna h."
          }
        }
      ]
    },
    {
      "tipo": "desafio",
      "titulo": "Más mates",
      "ejercicios": [
        {
          "id": "u23-e7",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "8/8/1R6/8/8/5K2/8/5k2 w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "b6b1"
          ],
          "enunciado": "Otro remate: da jaque mate.",
          "explicacion": "El rey no tenía ninguna salida.",
          "pistas": {
            "no-cumple-objetivo": "Busca el jaque que no le deja casillas."
          }
        },
        {
          "id": "u23-e8",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "6k1/8/6K1/8/1R6/8/8/8 w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "b4b8"
          ],
          "enunciado": "Otro remate: da jaque mate.",
          "explicacion": "El rey no tenía ninguna salida.",
          "pistas": {
            "no-cumple-objetivo": "Busca el jaque que no le deja casillas."
          }
        },
        {
          "id": "u23-e9",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "2k5/8/2K5/5R2/8/8/8/8 w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "f5f8"
          ],
          "enunciado": "Otro remate: da jaque mate.",
          "explicacion": "El rey no tenía ninguna salida.",
          "pistas": {
            "no-cumple-objetivo": "Busca el jaque que no le deja casillas."
          }
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "u23-partida",
      "texto": "Ahora tú: encierra al rey y da mate con la torre.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/8/3k4/8/8/8/4K2R w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya sabes dar mate con una torre!"
    }
  ]
};
