// Final 34: Alfiles iguales: rey por detrás. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f34",
  "numero": 34,
  "titulo": "Alfiles iguales: rey por detrás",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Alfiles iguales: rey por detrás",
      "texto": "Si el rey defensor está detrás del peón, no puedes ofrecer el cambio.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "4B3/2K5/3P4/2k5/8/7b/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su alfil vigila d7 desde esta diagonal.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:h3-c8",
              "tipo": "luz"
            },
            {
              "marcar": [
                "d7"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Y su rey está pegado a c6, detrás de tu peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "c5",
                "c6"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Si lo echas de una diagonal, se va a otra: son tablas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "e8",
                "d7"
              ]
            },
            {
              "mover": [
                "h3",
                "f1"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: es tablas: reconoce la defensa.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e8",
                "d7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f34-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "4B3/2K5/3P4/2k5/8/7b/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "d8"
          ]
        },
        "solucion": [
          "d8"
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
      "id": "f34-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "4B3/2K5/3P4/2k5/8/7b/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Bd7 Bf1",
          "di": "Tu alfil va a d7. El alfil rival va a f1.",
          "hacer": [
            {
              "flecha": [
                "e8",
                "d7"
              ]
            }
          ]
        },
        {
          "san": "Bg4 Bb5",
          "di": "Tu alfil va a g4. El alfil rival va a b5.",
          "hacer": [
            {
              "flecha": [
                "d7",
                "g4"
              ]
            }
          ]
        },
        {
          "san": "Bd7 Be2",
          "di": "Tu alfil va a d7. El alfil rival va a e2.",
          "hacer": [
            {
              "flecha": [
                "g4",
                "d7"
              ]
            }
          ]
        },
        {
          "san": "Bc6 Bg4",
          "di": "Tu alfil va a c6. El alfil rival va a g4. Es tablas: reconoce la defensa.",
          "hacer": [
            {
              "flecha": [
                "d7",
                "c6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f34-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "4B3/2K5/3P4/2k5/8/7b/8/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
