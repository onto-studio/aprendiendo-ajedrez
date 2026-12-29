// Final 9: Caballo en el rincón. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f09",
  "numero": 9,
  "titulo": "Caballo en el rincón",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Caballo en el rincón",
      "texto": "Un caballo en el rincón casi no tiene saltos y se vuelve un blanco.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "6nk/R7/6K1/8/8/8/8/8 w - - 1 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "El caballo rival no tiene dónde saltar: todas sus casillas están tomadas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "e7",
                "f6",
                "h6"
              ],
              "tipo": "x"
            },
            {
              "flecha": [
                "g8",
                "h6"
              ]
            }
          ]
        },
        {
          "di": "Lleva la torre a h7: tu rey la protege.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a7",
                "h7"
              ]
            },
            {
              "flecha": [
                "g6",
                "h7"
              ]
            }
          ]
        },
        {
          "di": "¡Jaque mate!",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "a7",
                "h7"
              ]
            },
            {
              "marcar": [
                "h8"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Recuerda: busca el golpe directo con la torre.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a7",
                "h7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f09-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "6nk/R7/6K1/8/8/8/8/8 w - - 1 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "h8"
          ]
        },
        "solucion": [
          "h8"
        ],
        "enunciado": "Toca el rey rival: es al que tienes que vigilar.",
        "explicacion": "Muy bien: ese es el rey rival.",
        "pistas": {
          "toca-otra": "Mira bien el tablero y prueba otra casilla."
        }
      }
    },
    {
      "tipo": "partida",
      "id": "f09-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "6nk/R7/6K1/8/8/8/8/8 w - - 1 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
