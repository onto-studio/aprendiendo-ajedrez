// Final 78: Peones separados. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f78",
  "numero": 78,
  "titulo": "Peones separados",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peones separados",
      "texto": "Dos peones separados se protegen solos.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/8/5k2/5P1P/8/8/K7 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Tu rey está lejos, pero tus peones se cuidan solos.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "f4",
                "h4"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Avanza h5: si comen f4, este es el cuadrado de h y su rey queda fuera.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h4",
                "h5"
              ]
            },
            {
              "mover": [
                "f5",
                "f4"
              ]
            },
            {
              "marcar": [
                "e5",
                "e6",
                "e7",
                "e8",
                "f5",
                "f6",
                "f7",
                "f8",
                "g5",
                "g6",
                "g7",
                "g8",
                "h5",
                "h6",
                "h7",
                "h8"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Cuando su rey va hacia h, avanza f.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h4",
                "h5"
              ]
            },
            {
              "mover": [
                "f5",
                "f6"
              ]
            },
            {
              "mover": [
                "a1",
                "b2"
              ]
            },
            {
              "mover": [
                "f6",
                "g7"
              ]
            },
            {
              "mover": [
                "f4",
                "f5"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: si el rey come uno, el otro corre a coronar.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h4",
                "h5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f78-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/5k2/5P1P/8/8/K7 w - - 0 1",
        "objetivo": "llega",
        "pieza": "h4",
        "destino": "h5",
        "solucion": [
          "h4h5"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón va a h5.",
        "pistas": {
          "no-cumple-objetivo": "Si el rey come uno, el otro corre a coronar.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f78-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/7k/5P1P/8/8/1K6/8 w - - 1 4",
        "objetivo": "llega",
        "pieza": "f5",
        "destino": "f6",
        "solucion": [
          "f5f6"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón va a f6.",
        "pistas": {
          "no-cumple-objetivo": "Si el rey come uno, el otro corre a coronar.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f78-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/8/5k2/5P1P/8/8/K7 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "h5 Kf6",
          "di": "Tu peón va a h5. Es la única que gana. El rey rival va a f6.",
          "hacer": [
            {
              "flecha": [
                "h4",
                "h5"
              ]
            }
          ]
        },
        {
          "san": "Kb2 Kg7",
          "di": "Tu rey va a b2. El rey rival va a g7.",
          "hacer": [
            {
              "flecha": [
                "a1",
                "b2"
              ]
            }
          ]
        },
        {
          "san": "f5 Kh6",
          "di": "Tu peón va a f5. El rey rival va a h6.",
          "hacer": [
            {
              "flecha": [
                "f4",
                "f5"
              ]
            }
          ]
        },
        {
          "san": "f6 Kh7",
          "di": "Tu peón va a f6. Es la única que gana. El rey rival va a h7. Si el rey come uno, el otro corre a coronar.",
          "hacer": [
            {
              "flecha": [
                "f5",
                "f6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f78-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/8/5k2/5P1P/8/8/K7 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
