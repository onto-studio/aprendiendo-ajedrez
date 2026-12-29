// Final 1: La regla del cuadrado. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f01",
  "numero": 1,
  "titulo": "La regla del cuadrado",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "La regla del cuadrado",
      "texto": "Si el rey rival no entra en el cuadrado del peón, el peón corona solo.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "6k1/8/8/8/8/8/P7/7K w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Mira el camino del peón: quiere llegar a a8 y convertirse en dama.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a2",
                "a8"
              ]
            },
            {
              "marcar": [
                "a8"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "El cuadrado del peón: desde a2 puede saltar dos, así que se dibuja desde a3 hasta f8.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "a3",
                "a4",
                "a5",
                "a6",
                "a7",
                "a8",
                "b3",
                "b4",
                "b5",
                "b6",
                "b7",
                "b8",
                "c3",
                "c4",
                "c5",
                "c6",
                "c7",
                "c8",
                "d3",
                "d4",
                "d5",
                "d6",
                "d7",
                "d8",
                "e3",
                "e4",
                "e5",
                "e6",
                "e7",
                "e8",
                "f3",
                "f4",
                "f5",
                "f6",
                "f7",
                "f8"
              ],
              "tipo": "zona"
            },
            {
              "flecha": [
                "a3",
                "f8"
              ]
            }
          ]
        },
        {
          "di": "Si el rey rival entra en el cuadrado, atrapa al peón. En g8 está afuera.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "a3",
                "a4",
                "a5",
                "a6",
                "a7",
                "a8",
                "b3",
                "b4",
                "b5",
                "b6",
                "b7",
                "b8",
                "c3",
                "c4",
                "c5",
                "c6",
                "c7",
                "c8",
                "d3",
                "d4",
                "d5",
                "d6",
                "d7",
                "d8",
                "e3",
                "e4",
                "e5",
                "e6",
                "e7",
                "e8",
                "f3",
                "f4",
                "f5",
                "f6",
                "f7",
                "f8"
              ],
              "tipo": "zona"
            },
            {
              "marcar": [
                "g8"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Avanza a a4: ahora el cuadrado es más chico y su rey no alcanza a entrar.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "a2",
                "a4"
              ]
            },
            {
              "marcar": [
                "a4",
                "a5",
                "a6",
                "a7",
                "a8",
                "b4",
                "b5",
                "b6",
                "b7",
                "b8",
                "c4",
                "c5",
                "c6",
                "c7",
                "c8",
                "d4",
                "d5",
                "d6",
                "d7",
                "d8",
                "e4",
                "e5",
                "e6",
                "e7",
                "e8"
              ],
              "tipo": "zona"
            },
            {
              "marcar": [
                "g8"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Recuerda: avanza sin miedo: cuenta las casillas antes que el rey rival.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a2",
                "a4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f01-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "6k1/8/8/8/8/8/P7/7K w - - 0 1",
        "objetivo": "llega",
        "pieza": "a2",
        "destino": "a4",
        "solucion": [
          "a2a4"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón va a a4.",
        "pistas": {
          "no-cumple-objetivo": "Avanza sin miedo: cuenta las casillas antes que el rey rival.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f01-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/5k2/8/8/P7/8/8/7K w - - 1 2",
        "objetivo": "llega",
        "pieza": "a4",
        "destino": "a5",
        "solucion": [
          "a4a5"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón va a a5.",
        "pistas": {
          "no-cumple-objetivo": "Avanza sin miedo: cuenta las casillas antes que el rey rival.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f01-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/4k3/P7/8/8/8/7K w - - 1 3",
        "objetivo": "llega",
        "pieza": "a5",
        "destino": "a6",
        "solucion": [
          "a5a6"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón va a a6.",
        "pistas": {
          "no-cumple-objetivo": "Avanza sin miedo: cuenta las casillas antes que el rey rival.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f01-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "6k1/8/8/8/8/8/P7/7K w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "a4 Kf7",
          "di": "Tu peón va a a4. Es la única que gana. El rey rival va a f7.",
          "hacer": [
            {
              "flecha": [
                "a2",
                "a4"
              ]
            }
          ]
        },
        {
          "san": "a5 Ke6",
          "di": "Tu peón va a a5. Es la única que gana. El rey rival va a e6.",
          "hacer": [
            {
              "flecha": [
                "a4",
                "a5"
              ]
            }
          ]
        },
        {
          "san": "a6 Kd6",
          "di": "Tu peón va a a6. Es la única que gana. El rey rival va a d6.",
          "hacer": [
            {
              "flecha": [
                "a5",
                "a6"
              ]
            }
          ]
        },
        {
          "san": "a7 Kc7",
          "di": "Tu peón va a a7. Es la única que gana. El rey rival va a c7.",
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
          "san": "a8=Q",
          "di": "Tu peón corona en a8. Avanza sin miedo: cuenta las casillas antes que el rey rival.",
          "hacer": [
            {
              "flecha": [
                "a7",
                "a8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f01-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "6k1/8/8/8/8/8/P7/7K w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
