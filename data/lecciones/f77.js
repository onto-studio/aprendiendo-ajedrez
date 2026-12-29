// Final 77: Peones doblados. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f77",
  "numero": 77,
  "titulo": "Peones doblados",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peones doblados",
      "texto": "Dos peones en la misma columna ganan con paciencia.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/1k6/8/1P6/1P6/1K6/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Tienes dos peones en la columna b.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "b4",
                "b5"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "El rey va primero: c3, d4, c5.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "c3",
                "d4",
                "c4",
                "c5"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Cuando sea el momento, entregas un peón y tu rey entra.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "b6",
                "b7"
              ],
              "tipo": "zona"
            },
            {
              "marcar": [
                "b5"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Recuerda: primero avanza el rey, el peón de atrás sirve para ganar un tiempo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "b3",
                "c3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f77-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/1k6/1P6/1P1K4/8/8/8 w - - 4 3",
        "objetivo": "llega",
        "pieza": "d4",
        "destino": "c4",
        "solucion": [
          "d4c4"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a c4.",
        "pistas": {
          "no-cumple-objetivo": "Primero avanza el rey, el peón de atrás sirve para ganar un tiempo.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f77-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/kP6/2K5/1P6/8/8/8 w - - 1 6",
        "objetivo": "llega",
        "pieza": "b6",
        "destino": "b7",
        "solucion": [
          "b6b7"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón va a b7.",
        "pistas": {
          "no-cumple-objetivo": "Primero avanza el rey, el peón de atrás sirve para ganar un tiempo.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f77-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/1k6/8/2K5/1P6/8/8/8 w - - 0 7",
        "objetivo": "llega",
        "pieza": "c5",
        "destino": "b5",
        "solucion": [
          "c5b5"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a b5.",
        "pistas": {
          "no-cumple-objetivo": "Primero avanza el rey, el peón de atrás sirve para ganar un tiempo.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f77-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/1k6/8/1P6/1P6/1K6/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kc3 Kc7",
          "di": "Tu rey va a c3. El rey rival va a c7.",
          "hacer": [
            {
              "flecha": [
                "b3",
                "c3"
              ]
            }
          ]
        },
        {
          "san": "Kd4 Kb6",
          "di": "Tu rey va a d4. El rey rival va a b6.",
          "hacer": [
            {
              "flecha": [
                "c3",
                "d4"
              ]
            }
          ]
        },
        {
          "san": "Kc4 Kc7",
          "di": "Tu rey va a c4. Es la única que gana. El rey rival va a c7.",
          "hacer": [
            {
              "flecha": [
                "d4",
                "c4"
              ]
            }
          ]
        },
        {
          "san": "Kc5 Kb7",
          "di": "Tu rey va a c5. El rey rival va a b7.",
          "hacer": [
            {
              "flecha": [
                "c4",
                "c5"
              ]
            }
          ]
        },
        {
          "san": "b6 Ka6",
          "di": "Tu peón va a b6. El rey rival va a a6.",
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
          "san": "b7 Kxb7",
          "di": "Tu peón va a b7. Es la única que gana. El rey rival come en b7.",
          "hacer": [
            {
              "flecha": [
                "b6",
                "b7"
              ]
            }
          ]
        },
        {
          "san": "Kb5",
          "di": "Tu rey va a b5. Es la única que gana. Primero avanza el rey, el peón de atrás sirve para ganar un tiempo.",
          "hacer": [
            {
              "flecha": [
                "c5",
                "b5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f77-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/1k6/8/1P6/1P6/1K6/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
