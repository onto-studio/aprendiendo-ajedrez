// Unidad: el mate más difícil: solo funciona en un rincón del color del alfil.
// Posiciones comprobadas con python-chess y la tabla de finales de Lichess. Textos de Capi originales (CC BY 4.0).

export default {
  "id": "u25",
  "numero": 19,
  "titulo": "El mate con alfil y caballo",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Alfil y caballo",
      "texto": "Es el mate más difícil. El secreto es elegir bien el rincón.",
      "estado": "pensando"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/8/4k3/8/8/8/1BN1K3 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tu alfil va por las casillas claras.",
          "hacer": [
            {
              "marcar": "linea:b1-h7",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Solo puedes dar mate en un rincón claro: a8 o h1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "marcar": [
                "a8",
                "h1"
              ],
              "tipo": "objetivo"
            },
            {
              "marcar": [
                "a1",
                "h8"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "El rival huye a un rincón oscuro: hay que sacarlo por la orilla.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "marcar": [
                "b8",
                "c8",
                "d8",
                "e8",
                "f8",
                "g8"
              ],
              "tipo": "zona"
            },
            {
              "flecha": [
                "h8",
                "a8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "explicacion",
      "fen": "k7/8/1K6/8/3N4/8/8/5B2 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Así termina. El alfil va a a6 y el rey no puede ir a b7.",
          "hacer": [
            {
              "mover": [
                "f1",
                "a6"
              ]
            },
            {
              "marcar": [
                "a7",
                "b7"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Tiene que ir a b8. Jaque con el caballo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "mover": [
                "a8",
                "b8"
              ]
            },
            {
              "mover": [
                "d4",
                "c6"
              ]
            }
          ]
        },
        {
          "di": "Vuelve a la esquina y el alfil da mate.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "mover": [
                "b8",
                "a8"
              ]
            },
            {
              "mover": [
                "a6",
                "b7"
              ]
            },
            {
              "marcar": "linea:a8-h1",
              "tipo": "luz"
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "u25-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/8/8/4k3/8/8/8/1BN1K3 w - - 0 1",
        "objetivo": "toca",
        "solucion": [
          "a8",
          "h1"
        ],
        "enunciado": "Toca un rincón donde puedas dar mate con este alfil.",
        "explicacion": "El rincón tiene que ser del mismo color que las casillas del alfil.",
        "acepta": {
          "lista": [
            "a8",
            "h1"
          ]
        },
        "pistas": {
          "toca-otra": "Tu alfil está en una casilla clara: busca una esquina clara."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "u25-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "k7/8/1K6/8/3N4/8/8/5B2 w - - 0 1",
        "objetivo": "llega",
        "solucion": [
          "f1a6"
        ],
        "enunciado": "Quítale b7 con el alfil.",
        "explicacion": "Solo le queda b8, y ahí viene el caballo.",
        "pieza": "f1",
        "destino": "a6",
        "pistas": {
          "no-cumple-objetivo": "El alfil va a a6.",
          "pieza-no-corresponde": "El alfil va a a6."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "u25-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "2k5/8/2K5/1N6/8/8/8/5B2 w - - 0 1",
        "objetivo": "llega",
        "solucion": [
          "b5c7"
        ],
        "enunciado": "Usa el caballo para empujarlo lejos del rincón oscuro.",
        "explicacion": "Desde c7 el caballo controla a8 y e8.",
        "pieza": "b5",
        "destino": "c7",
        "pistas": {
          "no-cumple-objetivo": "El caballo de b5 va a c7.",
          "pieza-no-corresponde": "El caballo de b5 va a c7."
        }
      }
    },
    {
      "tipo": "desafio",
      "titulo": "El remate",
      "ejercicios": [
        {
          "id": "u25-e4",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "8/8/8/1B6/6N1/8/5K2/7k w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "b5c6"
          ],
          "enunciado": "Da mate en h1.",
          "explicacion": "El rincón es claro, como tu alfil.",
          "pistas": {
            "no-cumple-objetivo": "El alfil da jaque por la diagonal larga."
          }
        },
        {
          "id": "u25-e5",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "8/8/8/8/8/3B2K1/4N3/7k w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "d3e4"
          ],
          "enunciado": "Otro mate en h1.",
          "explicacion": "Rey y caballo cierran las salidas; el alfil da jaque.",
          "pistas": {
            "no-cumple-objetivo": "Busca la diagonal que llega a h1."
          }
        },
        {
          "id": "u25-e6",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "k1K5/8/8/1N6/8/8/8/1B6 w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "b1e4"
          ],
          "enunciado": "Ahora el mate es en a8.",
          "explicacion": "El caballo y tu rey vigilan las casillas oscuras.",
          "pistas": {
            "no-cumple-objetivo": "El alfil da jaque desde lejos."
          }
        },
        {
          "id": "u25-e7",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "8/8/8/8/8/6K1/6B1/4N1k1 w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "e1f3"
          ],
          "enunciado": "Esta vez da el mate el caballo.",
          "explicacion": "El alfil cubre y el caballo remata.",
          "pistas": {
            "no-cumple-objetivo": "Busca un jaque con el caballo."
          }
        }
      ]
    },
    {
      "tipo": "desafio",
      "titulo": "Más mates",
      "ejercicios": [
        {
          "id": "u25-e8",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "k7/2K5/8/1N6/8/8/8/5B2 w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "f1g2"
          ],
          "enunciado": "Otro remate: da jaque mate.",
          "explicacion": "El rey no tenía ninguna salida.",
          "pistas": {
            "no-cumple-objetivo": "Busca el jaque que no le deja casillas."
          }
        },
        {
          "id": "u25-e9",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "8/8/6B1/8/6N1/8/8/5K1k w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "g6e4"
          ],
          "enunciado": "Otro remate: da jaque mate.",
          "explicacion": "El rey no tenía ninguna salida.",
          "pistas": {
            "no-cumple-objetivo": "Busca el jaque que no le deja casillas."
          }
        },
        {
          "id": "u25-e10",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "8/8/8/8/3N4/8/5KBk/8 w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "d4f3"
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
      "id": "u25-partida",
      "texto": "Ahora tú: termina el mate con alfil y caballo.",
      "niveles": [
        "dificil"
      ],
      "fen": "1k6/8/1K6/2N5/8/8/8/5B2 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Lograste el mate más difícil de todos!"
    }
  ]
};
