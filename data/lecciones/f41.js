// Final 41: Alfiles de distinto color: sexta. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f41",
  "numero": 41,
  "titulo": "Alfiles de distinto color: sexta",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Alfiles de distinto color: sexta",
      "texto": "Dos peones juntos en sexta suelen ganar aunque los alfiles sean distintos.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "4k3/8/4PP2/4K3/1b6/3B4/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Tus peones en sexta quieren e7 y f7.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e6",
                "e7"
              ]
            },
            {
              "flecha": [
                "f6",
                "f7"
              ]
            }
          ]
        },
        {
          "di": "Su alfil va por casillas oscuras; tu alfil manda en las claras.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:a3-f8",
              "tipo": "luz"
            },
            {
              "marcar": "linea:b5-e8",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Tu rey entra por f5, g6 y f7, donde su alfil no puede tocarlo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "f5",
                "g6",
                "f7"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: lleva tu rey al lado que el alfil rival no puede cubrir.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d3",
                "b5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f41-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "4k3/8/4PP2/4K3/1b6/3B4/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "e8",
            "f8"
          ]
        },
        "solucion": [
          "e8"
        ],
        "enunciado": "Toca la casilla donde quiere coronar el peón más avanzado.",
        "explicacion": "Esa es la casilla que hay que alcanzar o vigilar.",
        "pistas": {
          "toca-otra": "Mira bien el tablero y prueba otra casilla."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f41-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "4k3/8/4PP2/4K3/1b6/3B4/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Bb5+ Kd8",
          "di": "Tu alfil va a b5 y da jaque. El rey rival va a d8.",
          "hacer": [
            {
              "flecha": [
                "d3",
                "b5"
              ]
            }
          ]
        },
        {
          "san": "Kf5 Bc5",
          "di": "Tu rey va a f5. El alfil rival va a c5.",
          "hacer": [
            {
              "flecha": [
                "e5",
                "f5"
              ]
            }
          ]
        },
        {
          "san": "Kg6 Bb4",
          "di": "Tu rey va a g6. El alfil rival va a b4.",
          "hacer": [
            {
              "flecha": [
                "f5",
                "g6"
              ]
            }
          ]
        },
        {
          "san": "Kf7 Bc5",
          "di": "Tu rey va a f7. El alfil rival va a c5.",
          "hacer": [
            {
              "flecha": [
                "g6",
                "f7"
              ]
            }
          ]
        },
        {
          "san": "e7+",
          "di": "Tu peón va a e7 y da jaque. Lleva tu rey al lado que el alfil rival no puede cubrir.",
          "hacer": [
            {
              "flecha": [
                "e6",
                "e7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f41-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "4k3/8/4PP2/4K3/1b6/3B4/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
