// Final 2: Peón en sexta: la oposición. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f02",
  "numero": 2,
  "titulo": "Peón en sexta: la oposición",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peón en sexta: la oposición",
      "texto": "Con el peón casi arriba, importa mucho a quién le toca mover.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "5k2/8/5PK1/8/8/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Tu peón quiere llegar a f8. Tu rey cuida f7 y g7.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f6",
                "f8"
              ]
            },
            {
              "marcar": [
                "f7",
                "g7"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Avanza a f7: su rey tiene que salir de delante.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f6",
                "f7"
              ]
            },
            {
              "marcar": [
                "f8"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Tu rey entra en g7 y protege la casilla donde coronas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f6",
                "f7"
              ]
            },
            {
              "mover": [
                "f8",
                "e7"
              ]
            },
            {
              "mover": [
                "g6",
                "g7"
              ]
            },
            {
              "marcar": [
                "f8"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Recuerda: haz que sea el rival quien tenga que apartarse.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f6",
                "f7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f02-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "5k2/8/5PK1/8/8/8/8/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "f6",
        "destino": "f7",
        "solucion": [
          "f6f7"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón va a f7.",
        "pistas": {
          "no-cumple-objetivo": "Haz que sea el rival quien tenga que apartarse.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f02-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/4kP2/6K1/8/8/8/8/8 w - - 1 2",
        "objetivo": "llega",
        "pieza": "g6",
        "destino": "g7",
        "solucion": [
          "g6g7"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a g7.",
        "pistas": {
          "no-cumple-objetivo": "Haz que sea el rival quien tenga que apartarse.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f02-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "5k2/8/5PK1/8/8/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "f7 Ke7",
          "di": "Tu peón va a f7. Es la única que gana. El rey rival va a e7.",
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
          "san": "Kg7 Kd6",
          "di": "Tu rey va a g7. Es la única que gana. El rey rival va a d6.",
          "hacer": [
            {
              "flecha": [
                "g6",
                "g7"
              ]
            }
          ]
        },
        {
          "san": "f8=Q+ Kd5",
          "di": "Tu peón corona en f8 y da jaque. El rey rival va a d5.",
          "hacer": [
            {
              "flecha": [
                "f7",
                "f8"
              ]
            }
          ]
        },
        {
          "san": "Qb4 Ke5",
          "di": "Tu dama va a b4. El rey rival va a e5. Haz que sea el rival quien tenga que apartarse.",
          "hacer": [
            {
              "flecha": [
                "f8",
                "b4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f02-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "5k2/8/5PK1/8/8/8/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
