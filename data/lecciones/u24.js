// Unidad: dos alfiles juntos hacen una pared en diagonal; con ayuda del rey dan mate en un rincón.
// Posiciones comprobadas con python-chess y la tabla de finales de Lichess. Textos de Capi originales (CC BY 4.0).

export default {
  "id": "u24",
  "numero": 18,
  "titulo": "El mate con dos alfiles",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Dos alfiles",
      "texto": "Juntos forman una pared en diagonal que el rey no puede cruzar.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/4k3/8/8/3BB3/8/4K3 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Alfiles juntos, uno al lado del otro: mira sus dos diagonales.",
          "hacer": [
            {
              "marcar": "linea:b1-h7",
              "tipo": "luz"
            },
            {
              "marcar": "linea:c1-h6",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "El rey negro no puede pasar por ninguna de esas casillas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "marcar": "linea:b1-h7",
              "tipo": "luz"
            },
            {
              "marcar": "linea:c1-h6",
              "tipo": "luz"
            },
            {
              "marcar": [
                "f5",
                "f4",
                "g5"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Los alfiles avanzan juntos y tu rey ayuda, hasta llevarlo a un rincón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "marcar": [
                "a8",
                "h8",
                "a1",
                "h1"
              ],
              "tipo": "objetivo"
            }
          ]
        }
      ]
    },
    {
      "tipo": "explicacion",
      "fen": "7k/8/5K2/8/8/8/8/2BB4 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Ya está en el rincón. Primero el rey: a f7.",
          "hacer": [
            {
              "mover": [
                "f6",
                "f7"
              ]
            },
            {
              "marcar": [
                "g8",
                "g7"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Jaque con un alfil: tiene que volver a la esquina.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "mover": [
                "h8",
                "h7"
              ]
            },
            {
              "mover": [
                "d1",
                "c2"
              ]
            },
            {
              "marcar": "linea:b1-h7",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "¡Jaque mate con el otro alfil!",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "mover": [
                "h7",
                "h8"
              ]
            },
            {
              "mover": [
                "c1",
                "b2"
              ]
            },
            {
              "marcar": "linea:a1-h8",
              "tipo": "luz"
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "u24-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "7k/8/5K2/8/8/8/8/2BB4 w - - 0 1",
        "objetivo": "llega",
        "solucion": [
          "f6f7"
        ],
        "enunciado": "Acerca tu rey para quitarle g8 y g7.",
        "explicacion": "Desde f7 el rey negro solo puede ir a h7.",
        "pieza": "f6",
        "destino": "f7",
        "pistas": {
          "no-cumple-objetivo": "Tu rey va a f7.",
          "pieza-no-corresponde": "Tu rey va a f7."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "u24-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "6k1/8/6K1/8/8/8/8/2BB4 w - - 0 1",
        "objetivo": "llega",
        "solucion": [
          "c1h6"
        ],
        "enunciado": "Pon el alfil en h6 para cerrarle el paso.",
        "explicacion": "Ahora solo puede ir a la esquina: luego vienen dos jaques.",
        "pieza": "c1",
        "destino": "h6",
        "pistas": {
          "no-cumple-objetivo": "El alfil de c1 sube hasta h6.",
          "pieza-no-corresponde": "El alfil de c1 sube hasta h6."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "u24-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "k7/8/2K5/8/8/8/3BB3/8 w - - 0 1",
        "objetivo": "llega",
        "solucion": [
          "c6c7"
        ],
        "enunciado": "Acerca tu rey para encerrarlo en a8.",
        "explicacion": "El rey negro se queda casi sin casillas.",
        "pieza": "c6",
        "destino": "c7",
        "pistas": {
          "no-cumple-objetivo": "Tu rey va a c7.",
          "pieza-no-corresponde": "Tu rey va a c7."
        }
      }
    },
    {
      "tipo": "desafio",
      "titulo": "El remate",
      "ejercicios": [
        {
          "id": "u24-e4",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "5B1k/8/6K1/8/2B5/8/8/8 w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "f8g7"
          ],
          "enunciado": "Da mate con un alfil.",
          "explicacion": "El otro alfil ya le quitaba g8.",
          "pistas": {
            "no-cumple-objetivo": "El jaque va por la diagonal larga."
          }
        },
        {
          "id": "u24-e5",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "8/8/B7/8/8/8/kBK5/8 w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "a6c4"
          ],
          "enunciado": "Da mate en la orilla.",
          "explicacion": "Tu rey y un alfil le quitan las salidas; el otro da jaque.",
          "pistas": {
            "no-cumple-objetivo": "Mueve el alfil de a6 para dar jaque."
          }
        },
        {
          "id": "u24-e6",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "k7/8/K7/8/5B2/8/4B3/8 w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "e2f3"
          ],
          "enunciado": "Da mate en la esquina.",
          "explicacion": "Dos diagonales juntas y el rey encima.",
          "pistas": {
            "no-cumple-objetivo": "Busca la diagonal larga que llega a a8."
          }
        },
        {
          "id": "u24-e7",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "1k6/1B4B1/1K6/8/8/8/8/8 w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "g7e5"
          ],
          "enunciado": "Un mate más.",
          "explicacion": "Los dos alfiles trabajan en equipo.",
          "pistas": {
            "no-cumple-objetivo": "Mueve el alfil de g7 para dar jaque."
          }
        }
      ]
    },
    {
      "tipo": "desafio",
      "titulo": "Más mates",
      "ejercicios": [
        {
          "id": "u24-e8",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "8/8/6B1/8/8/1K6/8/k1B5 w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "c1b2"
          ],
          "enunciado": "Otro remate: da jaque mate.",
          "explicacion": "El rey no tenía ninguna salida.",
          "pistas": {
            "no-cumple-objetivo": "Busca el jaque que no le deja casillas."
          }
        },
        {
          "id": "u24-e9",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "8/8/8/8/8/1K3B2/1B6/1k6 w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "f3e4"
          ],
          "enunciado": "Otro remate: da jaque mate.",
          "explicacion": "El rey no tenía ninguna salida.",
          "pistas": {
            "no-cumple-objetivo": "Busca el jaque que no le deja casillas."
          }
        },
        {
          "id": "u24-e10",
          "tipo": "mueve",
          "modo": "ajedrez",
          "fen": "8/5B2/8/8/8/6B1/8/5K1k w - - 0 1",
          "objetivo": "mate1",
          "solucion": [
            "f7d5"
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
      "id": "u24-partida",
      "texto": "Ahora tú: lleva el rey al rincón y da mate con los dos alfiles.",
      "niveles": [
        "dificil"
      ],
      "fen": "6k1/8/4K3/8/8/8/8/2BB4 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya sabes dar mate con dos alfiles!"
    }
  ]
};
