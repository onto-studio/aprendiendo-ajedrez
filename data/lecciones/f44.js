// Final 44: Peones separados por una columna. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f44",
  "numero": 44,
  "titulo": "Peones separados por una columna",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peones separados por una columna",
      "texto": "Si el defensor coloca bien rey y alfil, dos peones no bastan.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "3k4/1K6/2PbP3/3B4/8/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Tus peones quieren e7 y c7.",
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
                "c6",
                "c7"
              ]
            }
          ]
        },
        {
          "di": "Su rey se planta en d8, entre los dos.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "d8"
              ],
              "tipo": "objetivo"
            },
            {
              "marcar": [
                "d7",
                "e7",
                "c7"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Y su alfil no suelta c7: por eso son tablas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:b8-h2",
              "tipo": "luz"
            },
            {
              "marcar": [
                "c7"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Recuerda: es tablas: fíjate en cómo se defiende.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d5",
                "b3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f44-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "3k4/1K6/2PbP3/3B4/8/8/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "c8",
            "e8"
          ]
        },
        "solucion": [
          "c8"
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
      "id": "f44-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "3k4/1K6/2PbP3/3B4/8/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Bb3 Bf4",
          "di": "Tu alfil va a b3. El alfil rival va a f4.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "b3"
              ]
            }
          ]
        },
        {
          "san": "Kb6 Bd6",
          "di": "Tu rey va a b6. El alfil rival va a d6.",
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
          "san": "Kb5 Bc7",
          "di": "Tu rey va a b5. El alfil rival va a c7.",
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
          "san": "Kc4 Bd6",
          "di": "Tu rey va a c4. El alfil rival va a d6.",
          "hacer": [
            {
              "flecha": [
                "b5",
                "c4"
              ]
            }
          ]
        },
        {
          "san": "Kd5 Bc7",
          "di": "Tu rey va a d5. El alfil rival va a c7.",
          "hacer": [
            {
              "flecha": [
                "c4",
                "d5"
              ]
            }
          ]
        },
        {
          "san": "Ke4 Bd6",
          "di": "Tu rey va a e4. El alfil rival va a d6.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "e4"
              ]
            }
          ]
        },
        {
          "san": "Kf5 Bc7",
          "di": "Tu rey va a f5. El alfil rival va a c7.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "f5"
              ]
            }
          ]
        },
        {
          "san": "Kf6 Bd6",
          "di": "Tu rey va a f6. El alfil rival va a d6.",
          "hacer": [
            {
              "flecha": [
                "f5",
                "f6"
              ]
            }
          ]
        },
        {
          "san": "Kf7 Bb4",
          "di": "Tu rey va a f7. El alfil rival va a b4. Es tablas: fíjate en cómo se defiende.",
          "hacer": [
            {
              "flecha": [
                "f6",
                "f7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f44-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "3k4/1K6/2PbP3/3B4/8/8/8/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
