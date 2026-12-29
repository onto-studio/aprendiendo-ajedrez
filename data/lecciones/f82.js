// Final 82: Carrera de peones pasados. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f82",
  "numero": 82,
  "titulo": "Carrera de peones pasados",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Carrera de peones pasados",
      "texto": "El rey puede ayudar a su peón y frenar al otro a la vez.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/6p1/7k/8/1K6/8/1P6/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Tu rey va a c5: ayuda a tu peón y vigila el suyo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "b4",
                "c5"
              ]
            }
          ]
        },
        {
          "di": "El cuadrado de su peón: tu rey está dentro.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "a1",
                "a2",
                "a3",
                "a4",
                "a5",
                "a6",
                "a7",
                "b1",
                "b2",
                "b3",
                "b4",
                "b5",
                "b6",
                "b7",
                "c1",
                "c2",
                "c3",
                "c4",
                "c5",
                "c6",
                "c7",
                "d1",
                "d2",
                "d3",
                "d4",
                "d5",
                "d6",
                "d7",
                "e1",
                "e2",
                "e3",
                "e4",
                "e5",
                "e6",
                "e7",
                "f1",
                "f2",
                "f3",
                "f4",
                "f5",
                "f6",
                "f7",
                "g1",
                "g2",
                "g3",
                "g4",
                "g5",
                "g6",
                "g7"
              ],
              "tipo": "zona"
            },
            {
              "marcar": [
                "b4"
              ],
              "tipo": "sol"
            }
          ]
        },
        {
          "di": "Después, a correr: b4, b5, b6.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "b2",
                "b8"
              ]
            },
            {
              "marcar": [
                "b8"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Recuerda: busca jugadas de rey que hagan dos trabajos.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "b4",
                "c5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f82-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/6p1/7k/8/1K6/8/1P6/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "b4",
        "destino": "c5",
        "solucion": [
          "b4c5"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a c5.",
        "pistas": {
          "no-cumple-objetivo": "Busca jugadas de rey que hagan dos trabajos.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f82-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/6p1/6k1/2K5/8/8/1P6/8 w - - 2 2",
        "objetivo": "llega",
        "pieza": "b2",
        "destino": "b4",
        "solucion": [
          "b2b4"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón va a b4.",
        "pistas": {
          "no-cumple-objetivo": "Busca jugadas de rey que hagan dos trabajos.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f82-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/5kp1/8/2K5/1P6/8/8/8 w - - 1 3",
        "objetivo": "llega",
        "pieza": "b4",
        "destino": "b5",
        "solucion": [
          "b4b5"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón va a b5.",
        "pistas": {
          "no-cumple-objetivo": "Busca jugadas de rey que hagan dos trabajos.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f82-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/6p1/7k/8/1K6/8/1P6/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kc5 Kg6",
          "di": "Tu rey va a c5. Es la única que gana. El rey rival va a g6.",
          "hacer": [
            {
              "flecha": [
                "b4",
                "c5"
              ]
            }
          ]
        },
        {
          "san": "b4 Kf7",
          "di": "Tu peón va a b4. Es la única que gana. El rey rival va a f7.",
          "hacer": [
            {
              "flecha": [
                "b2",
                "b4"
              ]
            }
          ]
        },
        {
          "san": "b5 Ke7",
          "di": "Tu peón va a b5. Es la única que gana. El rey rival va a e7.",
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
          "san": "Kc6 Kd8",
          "di": "Tu rey va a c6. Es la única que gana. El rey rival va a d8.",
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
          "san": "Kb7 g5",
          "di": "Tu rey va a b7. El peón rival va a g5.",
          "hacer": [
            {
              "flecha": [
                "c6",
                "b7"
              ]
            }
          ]
        },
        {
          "san": "b6 g4",
          "di": "Tu peón va a b6. El peón rival va a g4.",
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
          "san": "Ka7 g3",
          "di": "Tu rey va a a7. El peón rival va a g3.",
          "hacer": [
            {
              "flecha": [
                "b7",
                "a7"
              ]
            }
          ]
        },
        {
          "san": "b7 g2",
          "di": "Tu peón va a b7. Es la única que gana. El peón rival va a g2.",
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
          "san": "b8=Q+",
          "di": "Tu peón corona en b8 y da jaque. Busca jugadas de rey que hagan dos trabajos.",
          "hacer": [
            {
              "flecha": [
                "b7",
                "b8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f82-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/6p1/7k/8/1K6/8/1P6/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
