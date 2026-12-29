// Final 43: La jaula. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f43",
  "numero": 43,
  "titulo": "La jaula",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "La jaula",
      "texto": "Dos peones bien colocados pueden encerrar al alfil rival.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/5kb1/8/8/6K1/3B4/4PP2/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Los dos peones le van cerrando casillas al alfil rival.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f2",
                "f4"
              ]
            },
            {
              "flecha": [
                "e2",
                "e4"
              ]
            }
          ]
        },
        {
          "di": "Avanza paso a paso, siempre protegidos.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f2",
                "f4"
              ]
            },
            {
              "mover": [
                "g7",
                "f8"
              ]
            },
            {
              "mover": [
                "e2",
                "e4"
              ]
            },
            {
              "mover": [
                "f7",
                "e7"
              ]
            }
          ]
        },
        {
          "di": "Al final, con e5, su alfil queda enjaulado.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f2",
                "f4"
              ]
            },
            {
              "mover": [
                "g7",
                "f8"
              ]
            },
            {
              "mover": [
                "e2",
                "e4"
              ]
            },
            {
              "mover": [
                "f7",
                "e7"
              ]
            },
            {
              "mover": [
                "d3",
                "c4"
              ]
            },
            {
              "mover": [
                "f8",
                "g7"
              ]
            },
            {
              "mover": [
                "e4",
                "e5"
              ]
            },
            {
              "marcar": [
                "g7"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Recuerda: avanza paso a paso y ciérrale las casillas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f2",
                "f4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f43-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/5kb1/8/8/6K1/3B4/4PP2/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "e8",
            "f8"
          ]
        },
        "solucion": [
          "e8"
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
      "id": "f43-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/5kb1/8/8/6K1/3B4/4PP2/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "f4 Bf8",
          "di": "Tu peón va a f4. El alfil rival va a f8.",
          "hacer": [
            {
              "flecha": [
                "f2",
                "f4"
              ]
            }
          ]
        },
        {
          "san": "e4 Ke7",
          "di": "Tu peón va a e4. El rey rival va a e7.",
          "hacer": [
            {
              "flecha": [
                "e2",
                "e4"
              ]
            }
          ]
        },
        {
          "san": "Bc4 Bg7",
          "di": "Tu alfil va a c4. El alfil rival va a g7.",
          "hacer": [
            {
              "flecha": [
                "d3",
                "c4"
              ]
            }
          ]
        },
        {
          "san": "e5 Bh6",
          "di": "Tu peón va a e5. El alfil rival va a h6.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "e5"
              ]
            }
          ]
        },
        {
          "san": "Bb3 Bg7",
          "di": "Tu alfil va a b3. El alfil rival va a g7.",
          "hacer": [
            {
              "flecha": [
                "c4",
                "b3"
              ]
            }
          ]
        },
        {
          "san": "Kg5 Bh8",
          "di": "Tu rey va a g5. El alfil rival va a h8.",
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
          "san": "Kg6 Kf8",
          "di": "Tu rey va a g6. El rey rival va a f8.",
          "hacer": [
            {
              "flecha": [
                "g5",
                "g6"
              ]
            }
          ]
        },
        {
          "san": "Kh7 Bg7",
          "di": "Tu rey va a h7. El alfil rival va a g7.",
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
          "san": "Bc4",
          "di": "Tu alfil va a c4. Avanza paso a paso y ciérrale las casillas.",
          "hacer": [
            {
              "flecha": [
                "b3",
                "c4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f43-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/5kb1/8/8/6K1/3B4/4PP2/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
