// Final 79: Peones bloqueados. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f79",
  "numero": 79,
  "titulo": "Peones bloqueados",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peones bloqueados",
      "texto": "Con peones trabados gana quien llega a las casillas clave.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "k7/8/1p6/1P6/8/8/7K/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Tu meta es el peón b6: llegar a su lado y comerlo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "b6"
              ],
              "tipo": "objetivo"
            },
            {
              "marcar": [
                "a6",
                "c6",
                "d6"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Camina hacia el centro: g3, f4, e5, d5.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "g3",
                "f4",
                "e5",
                "d5"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Su rey no puede cuidar todas las casillas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h2",
                "g3"
              ]
            },
            {
              "mover": [
                "a8",
                "b7"
              ]
            },
            {
              "mover": [
                "g3",
                "f4"
              ]
            },
            {
              "mover": [
                "b7",
                "c7"
              ]
            },
            {
              "mover": [
                "f4",
                "e5"
              ]
            },
            {
              "mover": [
                "c7",
                "d7"
              ]
            },
            {
              "mover": [
                "e5",
                "d5"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: camina con el rey hacia el peón rival.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h2",
                "g3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f79-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "k7/8/1p6/1P6/8/8/7K/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "h2",
        "destino": "g3",
        "solucion": [
          "h2g3"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a g3.",
        "pistas": {
          "no-cumple-objetivo": "Camina con el rey hacia el peón rival.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f79-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/1k6/1p6/1P6/8/6K1/8/8 w - - 2 2",
        "objetivo": "llega",
        "pieza": "g3",
        "destino": "f4",
        "solucion": [
          "g3f4"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a f4.",
        "pistas": {
          "no-cumple-objetivo": "Camina con el rey hacia el peón rival.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f79-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/2k5/1p6/1P6/5K2/8/8/8 w - - 4 3",
        "objetivo": "llega",
        "pieza": "f4",
        "destino": "e5",
        "solucion": [
          "f4e5"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a e5.",
        "pistas": {
          "no-cumple-objetivo": "Camina con el rey hacia el peón rival.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f79-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "k7/8/1p6/1P6/8/8/7K/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kg3 Kb7",
          "di": "Tu rey va a g3. Es la única que gana. El rey rival va a b7.",
          "hacer": [
            {
              "flecha": [
                "h2",
                "g3"
              ]
            }
          ]
        },
        {
          "san": "Kf4 Kc7",
          "di": "Tu rey va a f4. Es la única que gana. El rey rival va a c7.",
          "hacer": [
            {
              "flecha": [
                "g3",
                "f4"
              ]
            }
          ]
        },
        {
          "san": "Ke5 Kd7",
          "di": "Tu rey va a e5. Es la única que gana. El rey rival va a d7.",
          "hacer": [
            {
              "flecha": [
                "f4",
                "e5"
              ]
            }
          ]
        },
        {
          "san": "Kd5 Kc7",
          "di": "Tu rey va a d5. Es la única que gana. El rey rival va a c7.",
          "hacer": [
            {
              "flecha": [
                "e5",
                "d5"
              ]
            }
          ]
        },
        {
          "san": "Ke6 Kc8",
          "di": "Tu rey va a e6. El rey rival va a c8.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "e6"
              ]
            }
          ]
        },
        {
          "san": "Kd6 Kb7",
          "di": "Tu rey va a d6. El rey rival va a b7.",
          "hacer": [
            {
              "flecha": [
                "e6",
                "d6"
              ]
            }
          ]
        },
        {
          "san": "Kd7 Kb8",
          "di": "Tu rey va a d7. El rey rival va a b8.",
          "hacer": [
            {
              "flecha": [
                "d6",
                "d7"
              ]
            }
          ]
        },
        {
          "san": "Kc6 Ka7",
          "di": "Tu rey va a c6. El rey rival va a a7.",
          "hacer": [
            {
              "flecha": [
                "d7",
                "c6"
              ]
            }
          ]
        },
        {
          "san": "Kc7 Ka8",
          "di": "Tu rey va a c7. El rey rival va a a8.",
          "hacer": [
            {
              "flecha": [
                "c6",
                "c7"
              ]
            }
          ]
        },
        {
          "san": "Kxb6",
          "di": "Tu rey come en b6. Camina con el rey hacia el peón rival.",
          "hacer": [
            {
              "flecha": [
                "c7",
                "b6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f79-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "k7/8/1p6/1P6/8/8/7K/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
