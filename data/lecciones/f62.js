// Final 62: El corte perfecto por la fila. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f62",
  "numero": 62,
  "titulo": "El corte perfecto por la fila",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "El corte perfecto por la fila",
      "texto": "La forma más sencilla de ganar: la torre corta al rey por una fila.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "r7/8/8/2R5/1P1k4/1K6/8/8 w - - 1 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Tu torre corta al rey rival por la fila 5.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:a5-h5",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Su rey no puede subir al camino de tu peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "b5",
                "b6",
                "b7",
                "b8"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Mejora la torre, sube el rey y después el peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "c5",
                "c6"
              ]
            },
            {
              "mover": [
                "a8",
                "b8"
              ]
            },
            {
              "mover": [
                "c6",
                "a6"
              ]
            },
            {
              "flecha": [
                "b3",
                "a4"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: con el rey rival cortado, avanza tu rey y luego el peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "c5",
                "c6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f62-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "1r6/8/R7/3k4/1P6/1K6/8/8 w - - 5 3",
        "objetivo": "llega",
        "pieza": "b3",
        "destino": "a4",
        "solucion": [
          "b3a4"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a a4.",
        "pistas": {
          "no-cumple-objetivo": "Con el rey rival cortado, avanza tu rey y luego el peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f62-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "1r6/8/R7/8/KPk5/8/8/8 w - - 7 4",
        "objetivo": "llega",
        "pieza": "a6",
        "destino": "c6",
        "solucion": [
          "a6c6"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu torre va a c6 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Con el rey rival cortado, avanza tu rey y luego el peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f62-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "1r6/R7/8/KPk5/8/8/8/8 w - - 9 10",
        "objetivo": "llega",
        "pieza": "a7",
        "destino": "c7",
        "solucion": [
          "a7c7"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu torre va a c7 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Con el rey rival cortado, avanza tu rey y luego el peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f62-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "r7/8/8/2R5/1P1k4/1K6/8/8 w - - 1 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rc6 Rb8",
          "di": "Tu torre va a c6. La torre rival va a b8.",
          "hacer": [
            {
              "flecha": [
                "c5",
                "c6"
              ]
            }
          ]
        },
        {
          "san": "Ra6 Kd5",
          "di": "Tu torre va a a6. El rey rival va a d5.",
          "hacer": [
            {
              "flecha": [
                "c6",
                "a6"
              ]
            }
          ]
        },
        {
          "san": "Ka4 Kc4",
          "di": "Tu rey va a a4. Es la única que gana. El rey rival va a c4.",
          "hacer": [
            {
              "flecha": [
                "b3",
                "a4"
              ]
            }
          ]
        },
        {
          "san": "Rc6+ Kd5",
          "di": "Tu torre va a c6 y da jaque. Es la única que gana. El rey rival va a d5.",
          "hacer": [
            {
              "flecha": [
                "a6",
                "c6"
              ]
            }
          ]
        },
        {
          "san": "b5 Ra8+",
          "di": "Tu peón va a b5. La torre rival va a a8 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "b4",
                "b5"
              ]
            }
          ]
        },
        {
          "san": "Kb4 Rb8",
          "di": "Tu rey va a b4. La torre rival va a b8.",
          "hacer": [
            {
              "flecha": [
                "a4",
                "b4"
              ]
            }
          ]
        },
        {
          "san": "Rc7 Kd6",
          "di": "Tu torre va a c7. El rey rival va a d6.",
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
          "san": "Ra7 Kd5",
          "di": "Tu torre va a a7. El rey rival va a d5.",
          "hacer": [
            {
              "flecha": [
                "c7",
                "a7"
              ]
            }
          ]
        },
        {
          "san": "Ka5 Kc5",
          "di": "Tu rey va a a5. El rey rival va a c5.",
          "hacer": [
            {
              "flecha": [
                "b4",
                "a5"
              ]
            }
          ]
        },
        {
          "san": "Rc7+ Kd6",
          "di": "Tu torre va a c7 y da jaque. Es la única que gana. El rey rival va a d6. Con el rey rival cortado, avanza tu rey y luego el peón.",
          "hacer": [
            {
              "flecha": [
                "a7",
                "c7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f62-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "r7/8/8/2R5/1P1k4/1K6/8/8 w - - 1 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
