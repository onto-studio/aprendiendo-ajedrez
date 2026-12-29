// Final 67: El rey encerrado delante del peón. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f67",
  "numero": 67,
  "titulo": "El rey encerrado delante del peón",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "El rey encerrado delante del peón",
      "texto": "Hay que sacar tu rey del rincón con ayuda de la torre.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "K7/P4k2/8/8/8/8/4R3/1r6 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Tu rey está atrapado: su torre domina la columna b.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:b1-b8",
              "tipo": "luz"
            },
            {
              "marcar": [
                "a8"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Tu torre da la vuelta para llegar a b8.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "e2",
                "h2"
              ]
            },
            {
              "mover": [
                "f7",
                "e7"
              ]
            },
            {
              "mover": [
                "h2",
                "h8"
              ]
            },
            {
              "mover": [
                "e7",
                "d6"
              ]
            },
            {
              "mover": [
                "h8",
                "b8"
              ]
            }
          ]
        },
        {
          "di": "Con la columna tapada, tu rey sale por b7.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "e2",
                "h2"
              ]
            },
            {
              "mover": [
                "f7",
                "e7"
              ]
            },
            {
              "mover": [
                "h2",
                "h8"
              ]
            },
            {
              "mover": [
                "e7",
                "d6"
              ]
            },
            {
              "mover": [
                "h8",
                "b8"
              ]
            },
            {
              "mover": [
                "b1",
                "a1"
              ]
            },
            {
              "mover": [
                "a8",
                "b7"
              ]
            },
            {
              "marcar": [
                "b7"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Recuerda: arma un refugio con la torre para salir sin jaques.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e2",
                "h2"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f67-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "K7/P3k3/8/8/8/8/7R/1r6 w - - 2 2",
        "objetivo": "llega",
        "pieza": "h2",
        "destino": "h8",
        "solucion": [
          "h2h8"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu torre va a h8.",
        "pistas": {
          "no-cumple-objetivo": "Arma un refugio con la torre para salir sin jaques.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f67-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "K6R/P7/3k4/8/8/8/8/1r6 w - - 4 3",
        "objetivo": "llega",
        "pieza": "h8",
        "destino": "b8",
        "solucion": [
          "h8b8"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu torre va a b8.",
        "pistas": {
          "no-cumple-objetivo": "Arma un refugio con la torre para salir sin jaques.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f67-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "KR6/P7/3k4/8/8/8/8/r7 w - - 6 4",
        "objetivo": "llega",
        "pieza": "a8",
        "destino": "b7",
        "solucion": [
          "a8b7"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a b7.",
        "pistas": {
          "no-cumple-objetivo": "Arma un refugio con la torre para salir sin jaques.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f67-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "K7/P4k2/8/8/8/8/4R3/1r6 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rh2 Ke7",
          "di": "Tu torre va a h2. El rey rival va a e7.",
          "hacer": [
            {
              "flecha": [
                "e2",
                "h2"
              ]
            }
          ]
        },
        {
          "san": "Rh8 Kd6",
          "di": "Tu torre va a h8. Es la única que gana. El rey rival va a d6.",
          "hacer": [
            {
              "flecha": [
                "h2",
                "h8"
              ]
            }
          ]
        },
        {
          "san": "Rb8 Ra1",
          "di": "Tu torre va a b8. Es la única que gana. La torre rival va a a1.",
          "hacer": [
            {
              "flecha": [
                "h8",
                "b8"
              ]
            }
          ]
        },
        {
          "san": "Kb7 Rb1+",
          "di": "Tu rey va a b7. Es la única que gana. La torre rival va a b1 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "a8",
                "b7"
              ]
            }
          ]
        },
        {
          "san": "Kc8 Rc1+",
          "di": "Tu rey va a c8. La torre rival va a c1 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "b7",
                "c8"
              ]
            }
          ]
        },
        {
          "san": "Kd8 Rh1",
          "di": "Tu rey va a d8. La torre rival va a h1.",
          "hacer": [
            {
              "flecha": [
                "c8",
                "d8"
              ]
            }
          ]
        },
        {
          "san": "Rb6+ Kc5",
          "di": "Tu torre va a b6 y da jaque. El rey rival va a c5.",
          "hacer": [
            {
              "flecha": [
                "b8",
                "b6"
              ]
            }
          ]
        },
        {
          "san": "Rc6+ Kb5",
          "di": "Tu torre va a c6 y da jaque. El rey rival va a b5.",
          "hacer": [
            {
              "flecha": [
                "b6",
                "c6"
              ]
            }
          ]
        },
        {
          "san": "Rc8 Rh8+",
          "di": "Tu torre va a c8. La torre rival va a h8 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "c6",
                "c8"
              ]
            }
          ]
        },
        {
          "san": "Kc7 Rh7+",
          "di": "Tu rey va a c7. Es la única que gana. La torre rival va a h7 y da jaque. Arma un refugio con la torre para salir sin jaques.",
          "hacer": [
            {
              "flecha": [
                "d8",
                "c7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f67-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "K7/P4k2/8/8/8/8/4R3/1r6 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
