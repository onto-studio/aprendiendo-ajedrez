// Final 93: Mate de alfil y caballo. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f93",
  "numero": 93,
  "titulo": "Mate de alfil y caballo",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Mate de alfil y caballo",
      "texto": "El alfil y el caballo juntos forman una barrera que encierra al rey.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/4k3/8/3K4/8/1B1N4/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Tu alfil va por las claras: el mate será en a8 o en h1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "a8",
                "h1"
              ],
              "tipo": "objetivo"
            },
            {
              "marcar": "linea:a2-g8",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "El caballo cubre las casillas que el alfil no puede.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "b2",
                "b4",
                "c5",
                "e5",
                "f4",
                "f2",
                "e1",
                "c1"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Acerca el rey antes de dar jaques.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d5",
                "e5"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: lleva al rey rival al rincón del color de tu alfil.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d5",
                "e5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f93-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/4k3/8/3K4/8/1B1N4/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "e7"
          ]
        },
        "solucion": [
          "e7"
        ],
        "enunciado": "Toca el rey rival: es al que tienes que vigilar.",
        "explicacion": "Muy bien: ese es el rey rival.",
        "pistas": {
          "toca-otra": "Mira bien el tablero y prueba otra casilla."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f93-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/4k3/8/3K4/8/1B1N4/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Ke5 Kd7",
          "di": "Tu rey va a e5. El rey rival va a d7.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "e5"
              ]
            }
          ]
        },
        {
          "san": "Bc4 Ke7",
          "di": "Tu alfil va a c4. El rey rival va a e7.",
          "hacer": [
            {
              "flecha": [
                "b3",
                "c4"
              ]
            }
          ]
        },
        {
          "san": "Nc5 Kf8",
          "di": "Tu caballo va a c5. El rey rival va a f8.",
          "hacer": [
            {
              "flecha": [
                "d3",
                "c5"
              ]
            }
          ]
        },
        {
          "san": "Kf6 Ke8",
          "di": "Tu rey va a f6. El rey rival va a e8. Lleva al rey rival al rincón del color de tu alfil.",
          "hacer": [
            {
              "flecha": [
                "e5",
                "f6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f93-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/4k3/8/3K4/8/1B1N4/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
