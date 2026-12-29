// Final 100: Dama contra torre y peón de torre. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f100",
  "numero": 100,
  "titulo": "Dama contra torre y peón de torre",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Dama contra torre y peón de torre",
      "texto": "Con el peón de torre hay menos sitio para defenderse.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/1k6/p5Q1/1r6/1K6/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Su torre está protegida por el peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a6",
                "b5"
              ]
            },
            {
              "marcar": [
                "b5"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Con jaques, la dama intenta separarlos del rey.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "g6",
                "f7"
              ]
            },
            {
              "flecha": [
                "g6",
                "d6"
              ]
            }
          ]
        },
        {
          "di": "Tu rey se acerca por a4 para meter presión.",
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
                "a4"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: usa la dama para separar rey y torre.",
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
                "a4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f100-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/1k6/p5Q1/1r6/1K6/8/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "a1"
          ]
        },
        "solucion": [
          "a1"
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
      "id": "f100-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/1k6/p5Q1/1r6/1K6/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Ka4 Rc5",
          "di": "Tu rey va a a4. La torre rival va a c5.",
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
          "san": "Qd6 Rc6",
          "di": "Tu dama va a d6. La torre rival va a c6.",
          "hacer": [
            {
              "flecha": [
                "g6",
                "d6"
              ]
            }
          ]
        },
        {
          "san": "Qe5 Kb6",
          "di": "Tu dama va a e5. El rey rival va a b6.",
          "hacer": [
            {
              "flecha": [
                "d6",
                "e5"
              ]
            }
          ]
        },
        {
          "san": "Kb4 Rc7",
          "di": "Tu rey va a b4. La torre rival va a c7. Usa la dama para separar rey y torre.",
          "hacer": [
            {
              "flecha": [
                "a4",
                "b4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f100-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/1k6/p5Q1/1r6/1K6/8/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
