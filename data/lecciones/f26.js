// Final 26: Torre contra peón de caballo. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f26",
  "numero": 26,
  "titulo": "Torre contra peón de caballo",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Torre contra peón de caballo",
      "texto": "Los peones cerca de la orilla tienen sus propias reglas.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "3K4/4R3/8/1p6/8/2k5/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Jaque en c7 para alejar a su rey de su peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "e7",
                "c7"
              ]
            },
            {
              "flecha": [
                "c7",
                "c3"
              ]
            }
          ]
        },
        {
          "di": "Mientras él se mueve, tu rey baja.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d8",
                "d7"
              ]
            },
            {
              "flecha": [
                "d7",
                "c5"
              ]
            }
          ]
        },
        {
          "di": "La torre puede frenar el peón en la columna b o en la primera fila.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:b1-b4",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Recuerda: separa al rey de su peón con jaques.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e7",
                "c7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f26-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "3K4/4R3/8/1p6/8/2k5/8/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "e7",
        "destino": "c7",
        "solucion": [
          "e7c7"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu torre va a c7 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Separa al rey de su peón con jaques.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f26-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/2R5/8/8/1K6/8/kp6/8 w - - 0 6",
        "objetivo": "llega",
        "pieza": "c7",
        "destino": "a7",
        "solucion": [
          "c7a7"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu torre va a a7 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Separa al rey de su peón con jaques.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f26-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/R7/8/8/8/1K6/1p6/2k5 w - - 4 8",
        "objetivo": "llega",
        "pieza": "a7",
        "destino": "c7",
        "solucion": [
          "a7c7"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu torre va a c7 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Separa al rey de su peón con jaques.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f26-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "3K4/4R3/8/1p6/8/2k5/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rc7+ Kb3",
          "di": "Tu torre va a c7 y da jaque. Es la única que gana. El rey rival va a b3.",
          "hacer": [
            {
              "flecha": [
                "e7",
                "c7"
              ]
            }
          ]
        },
        {
          "san": "Kd7 b4",
          "di": "Tu rey va a d7. El peón rival va a b4.",
          "hacer": [
            {
              "flecha": [
                "d8",
                "d7"
              ]
            }
          ]
        },
        {
          "san": "Kd6 Ka2",
          "di": "Tu rey va a d6. El rey rival va a a2.",
          "hacer": [
            {
              "flecha": [
                "d7",
                "d6"
              ]
            }
          ]
        },
        {
          "san": "Kc5 b3",
          "di": "Tu rey va a c5. El peón rival va a b3.",
          "hacer": [
            {
              "flecha": [
                "d6",
                "c5"
              ]
            }
          ]
        },
        {
          "san": "Kb4 b2",
          "di": "Tu rey va a b4. El peón rival va a b2.",
          "hacer": [
            {
              "flecha": [
                "c5",
                "b4"
              ]
            }
          ]
        },
        {
          "san": "Ra7+ Kb1",
          "di": "Tu torre va a a7 y da jaque. Es la única que gana. El rey rival va a b1.",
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
          "san": "Kb3 Kc1",
          "di": "Tu rey va a b3. El rey rival va a c1.",
          "hacer": [
            {
              "flecha": [
                "b4",
                "b3"
              ]
            }
          ]
        },
        {
          "san": "Rc7+ Kb1",
          "di": "Tu torre va a c7 y da jaque. Es la única que gana. El rey rival va a b1.",
          "hacer": [
            {
              "flecha": [
                "a7",
                "c7"
              ]
            }
          ]
        },
        {
          "san": "Rb7 Kc1",
          "di": "Tu torre va a b7. El rey rival va a c1.",
          "hacer": [
            {
              "flecha": [
                "c7",
                "b7"
              ]
            }
          ]
        },
        {
          "san": "Ka2",
          "di": "Tu rey va a a2. Separa al rey de su peón con jaques.",
          "hacer": [
            {
              "flecha": [
                "b3",
                "a2"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f26-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "3K4/4R3/8/1p6/8/2k5/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
