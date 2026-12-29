// Final 98: Peón de torre en sexta y alfil. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f98",
  "numero": 98,
  "titulo": "Peón de torre en sexta y alfil",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peón de torre en sexta y alfil",
      "texto": "El alfil solo tiene que vigilar la casilla por donde pasa el peón.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "7k/R7/7P/6K1/8/8/2b5/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su alfil vigila h7 desde la diagonal.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:b1-h7",
              "tipo": "luz"
            },
            {
              "marcar": [
                "h7"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Su rey está en la esquina, delante del peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "h8"
              ],
              "tipo": "x"
            },
            {
              "flecha": [
                "h6",
                "h8"
              ]
            }
          ]
        },
        {
          "di": "Si empujas a h7, lo comen y no queda con qué ganar.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h6",
                "h7"
              ]
            },
            {
              "flecha": [
                "c2",
                "h7"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: son tablas: aprende la fortaleza.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a7",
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
        "id": "f98-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "7k/R7/7P/6K1/8/8/2b5/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "h8"
          ]
        },
        "solucion": [
          "h8"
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
      "id": "f98-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "7k/R7/7P/6K1/8/8/2b5/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rc7 Bd3",
          "di": "Tu torre va a c7. El alfil rival va a d3.",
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
          "san": "Kf6 Be4",
          "di": "Tu rey va a f6. El alfil rival va a e4.",
          "hacer": [
            {
              "flecha": [
                "g5",
                "f6"
              ]
            }
          ]
        },
        {
          "san": "h7 Bxh7",
          "di": "Tu peón va a h7. El alfil rival come en h7.",
          "hacer": [
            {
              "flecha": [
                "h6",
                "h7"
              ]
            }
          ]
        },
        {
          "san": "Rxh7+ Kxh7",
          "di": "Tu torre come en h7 y da jaque. El rey rival come en h7. Son tablas: aprende la fortaleza.",
          "hacer": [
            {
              "flecha": [
                "c7",
                "h7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f98-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "7k/R7/7P/6K1/8/8/2b5/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
