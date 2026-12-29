// Final 51: Peones central y de torre lejanos. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f51",
  "numero": 51,
  "titulo": "Peones central y de torre lejanos",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peones central y de torre lejanos",
      "texto": "Con mucho espacio para tu rey, los dos peones ganan.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/b7/P7/3Bk3/2K1P3/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Tus peones están muy separados.",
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
                "a8"
              ]
            },
            {
              "flecha": [
                "e4",
                "e8"
              ]
            }
          ]
        },
        {
          "di": "Su alfil cuida a7 y su rey frena al peón e.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "a7",
                "e5"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Tu rey da un rodeo por el lado libre y entra.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "d3",
                "e2",
                "f1",
                "g2",
                "h3"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: da un rodeo con el rey por el lado libre.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "c4",
                "d3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f51-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/b7/P7/3Bk3/2K1P3/8/8/8 w - - 0 1",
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
      "id": "f51-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/b7/P7/3Bk3/2K1P3/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kd3 Kf4",
          "di": "Tu rey va a d3. El rey rival va a f4.",
          "hacer": [
            {
              "flecha": [
                "c4",
                "d3"
              ]
            }
          ]
        },
        {
          "san": "Ke2 Bb6",
          "di": "Tu rey va a e2. El alfil rival va a b6.",
          "hacer": [
            {
              "flecha": [
                "d3",
                "e2"
              ]
            }
          ]
        },
        {
          "san": "Kf1 Ba7",
          "di": "Tu rey va a f1. El alfil rival va a a7.",
          "hacer": [
            {
              "flecha": [
                "e2",
                "f1"
              ]
            }
          ]
        },
        {
          "san": "Kg2 Bb6",
          "di": "Tu rey va a g2. El alfil rival va a b6.",
          "hacer": [
            {
              "flecha": [
                "f1",
                "g2"
              ]
            }
          ]
        },
        {
          "san": "Kh3 Bf2",
          "di": "Tu rey va a h3. El alfil rival va a f2.",
          "hacer": [
            {
              "flecha": [
                "g2",
                "h3"
              ]
            }
          ]
        },
        {
          "san": "Bb7 Kg5",
          "di": "Tu alfil va a b7. El rey rival va a g5.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "b7"
              ]
            }
          ]
        },
        {
          "san": "Bc6 Kf4",
          "di": "Tu alfil va a c6. El rey rival va a f4.",
          "hacer": [
            {
              "flecha": [
                "b7",
                "c6"
              ]
            }
          ]
        },
        {
          "san": "Bd5 Be3",
          "di": "Tu alfil va a d5. El alfil rival va a e3.",
          "hacer": [
            {
              "flecha": [
                "c6",
                "d5"
              ]
            }
          ]
        },
        {
          "san": "Kh4 Ke5",
          "di": "Tu rey va a h4. El rey rival va a e5.",
          "hacer": [
            {
              "flecha": [
                "h3",
                "h4"
              ]
            }
          ]
        },
        {
          "san": "Kh5 Kf6",
          "di": "Tu rey va a h5. El rey rival va a f6. Da un rodeo con el rey por el lado libre.",
          "hacer": [
            {
              "flecha": [
                "h4",
                "h5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f51-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/b7/P7/3Bk3/2K1P3/8/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
