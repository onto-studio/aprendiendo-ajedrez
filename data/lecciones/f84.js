// Final 84: Peón pasado central y cercano. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f84",
  "numero": 84,
  "titulo": "Peón pasado central y cercano",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peón pasado central y cercano",
      "texto": "Si el peón pasado está cerca, el que defiende tiene contrajuego.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/p7/P7/8/8/3k4/3P4/3K4 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Los peones de la columna a están trabados.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "a6",
                "a7"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Tu peón d está muy cerca de su rey.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "d3"
              ],
              "tipo": "x"
            },
            {
              "flecha": [
                "d2",
                "d8"
              ]
            }
          ]
        },
        {
          "di": "El rival lo frena y todavía puede defender a7: tablas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "c4",
                "c5",
                "d5",
                "d6"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: son tablas: el rival tiene con qué defenderse.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d1",
                "c1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f84-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/p7/P7/8/8/3k4/3P4/3K4 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "a8"
          ]
        },
        "solucion": [
          "a8"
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
      "id": "f84-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/p7/P7/8/8/3k4/3P4/3K4 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kc1 Kd4",
          "di": "Tu rey va a c1. El rey rival va a d4.",
          "hacer": [
            {
              "flecha": [
                "d1",
                "c1"
              ]
            }
          ]
        },
        {
          "san": "Kc2 Kc4",
          "di": "Tu rey va a c2. El rey rival va a c4.",
          "hacer": [
            {
              "flecha": [
                "c1",
                "c2"
              ]
            }
          ]
        },
        {
          "san": "d3+ Kd4",
          "di": "Tu peón va a d3 y da jaque. El rey rival va a d4.",
          "hacer": [
            {
              "flecha": [
                "d2",
                "d3"
              ]
            }
          ]
        },
        {
          "san": "Kd2 Kd5",
          "di": "Tu rey va a d2. El rey rival va a d5.",
          "hacer": [
            {
              "flecha": [
                "c2",
                "d2"
              ]
            }
          ]
        },
        {
          "san": "Kc3 Kc5",
          "di": "Tu rey va a c3. El rey rival va a c5.",
          "hacer": [
            {
              "flecha": [
                "d2",
                "c3"
              ]
            }
          ]
        },
        {
          "san": "d4+ Kd5",
          "di": "Tu peón va a d4 y da jaque. El rey rival va a d5.",
          "hacer": [
            {
              "flecha": [
                "d3",
                "d4"
              ]
            }
          ]
        },
        {
          "san": "Kd3 Kd6",
          "di": "Tu rey va a d3. El rey rival va a d6.",
          "hacer": [
            {
              "flecha": [
                "c3",
                "d3"
              ]
            }
          ]
        },
        {
          "san": "Kc4 Kc6",
          "di": "Tu rey va a c4. El rey rival va a c6.",
          "hacer": [
            {
              "flecha": [
                "d3",
                "c4"
              ]
            }
          ]
        },
        {
          "san": "d5+ Kd6",
          "di": "Tu peón va a d5 y da jaque. El rey rival va a d6.",
          "hacer": [
            {
              "flecha": [
                "d4",
                "d5"
              ]
            }
          ]
        },
        {
          "san": "Kd4 Kd7",
          "di": "Tu rey va a d4. El rey rival va a d7. Son tablas: el rival tiene con qué defenderse.",
          "hacer": [
            {
              "flecha": [
                "c4",
                "d4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f84-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/p7/P7/8/8/3k4/3P4/3K4 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
