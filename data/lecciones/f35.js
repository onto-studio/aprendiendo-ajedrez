// Final 35: Alfiles iguales: diagonal corta. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f35",
  "numero": 35,
  "titulo": "Alfiles iguales: diagonal corta",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Alfiles iguales: diagonal corta",
      "texto": "Si una diagonal del alfil rival es muy corta, el peón pasa.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/K7/1P6/k4B2/8/5b2/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Su alfil cuida b7 desde una diagonal larga y desde otra corta.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:a8-h1",
              "tipo": "luz"
            },
            {
              "marcar": "linea:a6-c8",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "La corta tiene solo tres casillas: ahí no le alcanza.",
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
                "b7",
                "c8"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Tu alfil va a c8 y b7 para echarlo y abrir paso.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f5",
                "c8"
              ]
            },
            {
              "mover": [
                "f3",
                "e4"
              ]
            },
            {
              "mover": [
                "c8",
                "b7"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: obliga al alfil a la diagonal corta y échalo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f5",
                "c8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f35-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/K7/1P6/k4B2/8/5b2/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "b8"
          ]
        },
        "solucion": [
          "b8"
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
      "id": "f35-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/K7/1P6/k4B2/8/5b2/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Bc8 Be4",
          "di": "Tu alfil va a c8. El alfil rival va a e4.",
          "hacer": [
            {
              "flecha": [
                "f5",
                "c8"
              ]
            }
          ]
        },
        {
          "san": "Bb7 Bd3",
          "di": "Tu alfil va a b7. El alfil rival va a d3.",
          "hacer": [
            {
              "flecha": [
                "c8",
                "b7"
              ]
            }
          ]
        },
        {
          "san": "Bf3 Ba6",
          "di": "Tu alfil va a f3. El alfil rival va a a6.",
          "hacer": [
            {
              "flecha": [
                "b7",
                "f3"
              ]
            }
          ]
        },
        {
          "san": "Bg4 Kb5",
          "di": "Tu alfil va a g4. El rey rival va a b5. Obliga al alfil a la diagonal corta y échalo.",
          "hacer": [
            {
              "flecha": [
                "f3",
                "g4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f35-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/K7/1P6/k4B2/8/5b2/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
