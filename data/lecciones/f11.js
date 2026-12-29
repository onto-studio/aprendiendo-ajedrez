// Final 11: Peón de caballo contra caballo. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f11",
  "numero": 11,
  "titulo": "Peón de caballo contra caballo",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peón de caballo contra caballo",
      "texto": "Cerca de la orilla el caballo tiene menos saltos para frenar al peón.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "1K6/7k/1P6/4n3/8/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Avanza el peón a b7: amenaza coronar.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "b6",
                "b7"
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
          "di": "El caballo solo puede dar jaques para frenarte.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "b6",
                "b7"
              ]
            },
            {
              "mover": [
                "e5",
                "d7"
              ]
            },
            {
              "flecha": [
                "d7",
                "b8"
              ]
            }
          ]
        },
        {
          "di": "Tu rey pasa por c8 y d8 hasta que se acaben los jaques.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "c8",
                "d8"
              ],
              "tipo": "zona"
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
          "di": "Recuerda: avanza el peón y usa tu rey para estorbar al caballo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "b6",
                "b7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f11-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "1K6/7k/1P6/4n3/8/8/8/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "b6",
        "destino": "b7",
        "solucion": [
          "b6b7"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón va a b7.",
        "pistas": {
          "no-cumple-objetivo": "Avanza el peón y usa tu rey para estorbar al caballo.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f11-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "1K6/1P1n3k/8/8/8/8/8/8 w - - 1 2",
        "objetivo": "llega",
        "pieza": "b8",
        "destino": "c8",
        "solucion": [
          "b8c8"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a c8.",
        "pistas": {
          "no-cumple-objetivo": "Avanza el peón y usa tu rey para estorbar al caballo.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f11-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "1K6/7k/1P6/4n3/8/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "b7 Nd7+",
          "di": "Tu peón va a b7. Es la única que gana. El caballo rival va a d7 y da jaque.",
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
          "san": "Kc8 Nb6+",
          "di": "Tu rey va a c8. Es la única que gana. El caballo rival va a b6 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "b8",
                "c8"
              ]
            }
          ]
        },
        {
          "san": "Kd8 Nd5",
          "di": "Tu rey va a d8. El caballo rival va a d5.",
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
          "san": "b8=Q Kg6",
          "di": "Tu peón corona en b8. El rey rival va a g6. Avanza el peón y usa tu rey para estorbar al caballo.",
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
      "id": "f11-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "1K6/7k/1P6/4n3/8/8/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
