// Final 88: Rey contra dos peones pasados. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f88",
  "numero": 88,
  "titulo": "Rey contra dos peones pasados",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Rey contra dos peones pasados",
      "texto": "El rey puede frenar dos peones separados si elige bien el orden.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/6k1/6P1/3p3P/p7/8/2K5/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Sus peones quieren a1 y d1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a4",
                "a1"
              ]
            },
            {
              "flecha": [
                "d5",
                "d1"
              ]
            }
          ]
        },
        {
          "di": "Ve primero por el peón a.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "c2",
                "c3"
              ]
            },
            {
              "mover": [
                "g7",
                "h6"
              ]
            },
            {
              "mover": [
                "c3",
                "b4"
              ]
            },
            {
              "mover": [
                "d5",
                "d4"
              ]
            },
            {
              "mover": [
                "b4",
                "a4"
              ]
            }
          ]
        },
        {
          "di": "Cuadrado del peón d: tu rey vuelve a entrar en él.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "c2",
                "c3"
              ]
            },
            {
              "mover": [
                "g7",
                "h6"
              ]
            },
            {
              "mover": [
                "c3",
                "b4"
              ]
            },
            {
              "mover": [
                "d5",
                "d4"
              ]
            },
            {
              "mover": [
                "b4",
                "a4"
              ]
            },
            {
              "marcar": [
                "a1",
                "a2",
                "a3",
                "a4",
                "b1",
                "b2",
                "b3",
                "b4",
                "c1",
                "c2",
                "c3",
                "c4",
                "d1",
                "d2",
                "d3",
                "d4"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: mira cuál corre más y atrápalo primero.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "c2",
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
        "id": "f88-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/6k1/6P1/3p3P/p7/8/2K5/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "c2",
        "destino": "c3",
        "solucion": [
          "c2c3"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a c3.",
        "pistas": {
          "no-cumple-objetivo": "Mira cuál corre más y atrápalo primero.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f88-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/6Pk/3p3P/p7/2K5/8/8 w - - 2 2",
        "objetivo": "llega",
        "pieza": "c3",
        "destino": "b4",
        "solucion": [
          "c3b4"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a b4.",
        "pistas": {
          "no-cumple-objetivo": "Mira cuál corre más y atrápalo primero.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f88-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/6Pk/7P/pK1p4/8/8/8 w - - 0 3",
        "objetivo": "llega",
        "pieza": "b4",
        "destino": "a4",
        "solucion": [
          "b4a4"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey come en a4.",
        "pistas": {
          "no-cumple-objetivo": "Mira cuál corre más y atrápalo primero.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f88-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/6k1/6P1/3p3P/p7/8/2K5/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kc3 Kh6",
          "di": "Tu rey va a c3. Es la única que gana. El rey rival va a h6.",
          "hacer": [
            {
              "flecha": [
                "c2",
                "c3"
              ]
            }
          ]
        },
        {
          "san": "Kb4 d4",
          "di": "Tu rey va a b4. Es la única que gana. El peón rival va a d4.",
          "hacer": [
            {
              "flecha": [
                "c3",
                "b4"
              ]
            }
          ]
        },
        {
          "san": "Kxa4 d3",
          "di": "Tu rey come en a4. Es la única que gana. El peón rival va a d3.",
          "hacer": [
            {
              "flecha": [
                "b4",
                "a4"
              ]
            }
          ]
        },
        {
          "san": "Kb3 d2",
          "di": "Tu rey va a b3. Es la única que gana. El peón rival va a d2. Mira cuál corre más y atrápalo primero.",
          "hacer": [
            {
              "flecha": [
                "a4",
                "b3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f88-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/6k1/6P1/3p3P/p7/8/2K5/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
