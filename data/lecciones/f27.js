// Final 27: Torre contra peón de torre. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f27",
  "numero": 27,
  "titulo": "Torre contra peón de torre",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Torre contra peón de torre",
      "texto": "Si atacas desde atrás con tu rey, el peón de la orilla cae.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "7R/8/1K6/8/pk6/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Jaque en h4: su rey tiene que ponerse delante.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h8",
                "h4"
              ]
            },
            {
              "flecha": [
                "h4",
                "b4"
              ]
            }
          ]
        },
        {
          "di": "Tu rey lo sigue desde atrás y lo empuja.",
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
                "b4",
                "b3"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Entre rey y torre el peón nunca llega a a1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "a1"
              ],
              "tipo": "objetivo"
            },
            {
              "flecha": [
                "a4",
                "a1"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: los jaques empujan al rey rival delante de su peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h8",
                "h4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f27-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "7R/8/1K6/8/pk6/8/8/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "h8",
        "destino": "h4",
        "solucion": [
          "h8h4"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu torre va a h4 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Los jaques empujan al rey rival delante de su peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f27-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/1K6/7R/pk6/8/8 w - - 0 3",
        "objetivo": "llega",
        "pieza": "h4",
        "destino": "h3",
        "solucion": [
          "h4h3"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu torre va a h3 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Los jaques empujan al rey rival delante de su peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f27-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/8/1K6/7R/pk6/8 w - - 0 5",
        "objetivo": "llega",
        "pieza": "h3",
        "destino": "h2",
        "solucion": [
          "h3h2"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu torre va a h2 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Los jaques empujan al rey rival delante de su peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f27-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "7R/8/1K6/8/pk6/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rh4+ Kb3",
          "di": "Tu torre va a h4 y da jaque. Es la única que gana. El rey rival va a b3.",
          "hacer": [
            {
              "flecha": [
                "h8",
                "h4"
              ]
            }
          ]
        },
        {
          "san": "Kb5 a3",
          "di": "Tu rey va a b5. El peón rival va a a3.",
          "hacer": [
            {
              "flecha": [
                "b6",
                "b5"
              ]
            }
          ]
        },
        {
          "san": "Rh3+ Kb2",
          "di": "Tu torre va a h3 y da jaque. Es la única que gana. El rey rival va a b2.",
          "hacer": [
            {
              "flecha": [
                "h4",
                "h3"
              ]
            }
          ]
        },
        {
          "san": "Kb4 a2",
          "di": "Tu rey va a b4. El peón rival va a a2.",
          "hacer": [
            {
              "flecha": [
                "b5",
                "b4"
              ]
            }
          ]
        },
        {
          "san": "Rh2+ Kb1",
          "di": "Tu torre va a h2 y da jaque. Es la única que gana. El rey rival va a b1.",
          "hacer": [
            {
              "flecha": [
                "h3",
                "h2"
              ]
            }
          ]
        },
        {
          "san": "Kb3",
          "di": "Tu rey va a b3. Los jaques empujan al rey rival delante de su peón.",
          "hacer": [
            {
              "flecha": [
                "b4",
                "b3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f27-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "7R/8/1K6/8/pk6/8/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
