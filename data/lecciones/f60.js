// Final 60: Cortado por dos columnas. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f60",
  "numero": 60,
  "titulo": "Cortado por dos columnas",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Cortado por dos columnas",
      "texto": "Con el rey rival cortado por dos columnas, el peón avanza.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "2r5/8/5k2/8/2P5/2K5/8/4R3 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Tu torre corta por la columna e: su rey no puede pasar.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:e1-e8",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Entre su rey y tu peón hay dos columnas de distancia.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "e6",
                "e5",
                "e4"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Sube tu rey primero y luego el peón.",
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
                "b5",
                "b6"
              ],
              "tipo": "zona"
            },
            {
              "flecha": [
                "c4",
                "c8"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: sube rey y peón juntos, protegido por la torre.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "c3",
                "b4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f60-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/1K2k3/8/2r5/2P5/8/8/2R5 w - - 12 7",
        "objetivo": "llega",
        "pieza": "b7",
        "destino": "b6",
        "solucion": [
          "b7b6"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a b6.",
        "pistas": {
          "no-cumple-objetivo": "Sube rey y peón juntos, protegido por la torre.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f60-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "2r5/8/5k2/8/2P5/2K5/8/4R3 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kb4 Rb8+",
          "di": "Tu rey va a b4. La torre rival va a b8 y da jaque.",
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
          "san": "Ka5 Rc8",
          "di": "Tu rey va a a5. La torre rival va a c8.",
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
          "san": "Kb5 Rb8+",
          "di": "Tu rey va a b5. La torre rival va a b8 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "a5",
                "b5"
              ]
            }
          ]
        },
        {
          "san": "Ka6 Rc8",
          "di": "Tu rey va a a6. La torre rival va a c8.",
          "hacer": [
            {
              "flecha": [
                "b5",
                "a6"
              ]
            }
          ]
        },
        {
          "san": "Rc1 Ke7",
          "di": "Tu torre va a c1. El rey rival va a e7.",
          "hacer": [
            {
              "flecha": [
                "e1",
                "c1"
              ]
            }
          ]
        },
        {
          "san": "Kb7 Rc5",
          "di": "Tu rey va a b7. La torre rival va a c5.",
          "hacer": [
            {
              "flecha": [
                "a6",
                "b7"
              ]
            }
          ]
        },
        {
          "san": "Kb6 Rh5",
          "di": "Tu rey va a b6. Es la única que gana. La torre rival va a h5.",
          "hacer": [
            {
              "flecha": [
                "b7",
                "b6"
              ]
            }
          ]
        },
        {
          "san": "c5 Kd8",
          "di": "Tu peón va a c5. El rey rival va a d8.",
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
          "san": "Rd1+ Kc8",
          "di": "Tu torre va a d1 y da jaque. El rey rival va a c8.",
          "hacer": [
            {
              "flecha": [
                "c1",
                "d1"
              ]
            }
          ]
        },
        {
          "san": "Rg1 Rh8",
          "di": "Tu torre va a g1. La torre rival va a h8. Sube rey y peón juntos, protegido por la torre.",
          "hacer": [
            {
              "flecha": [
                "d1",
                "g1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f60-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "2r5/8/5k2/8/2P5/2K5/8/4R3 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
