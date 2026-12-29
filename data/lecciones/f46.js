// Final 46: El método para ganar. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f46",
  "numero": 46,
  "titulo": "El método para ganar",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "El método para ganar",
      "texto": "Con peones separados hay un orden exacto para avanzar.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/2kB4/2P5/6b1/4K3/5P2/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Primero avanza el peón que está lejos del rey rival.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f3",
                "f4"
              ]
            }
          ]
        },
        {
          "di": "Tu rey va a ayudarlo: d5, e6, f5.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "d5",
                "e6",
                "f5"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "El alfil rival tiene que entregarse por un peón y el otro corona.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f3",
                "f8"
              ]
            },
            {
              "flecha": [
                "c6",
                "c8"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: primero el peón lejano, después cruza con el rey.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f3",
                "f4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f46-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/2kB4/2P5/6b1/4K3/5P2/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "c8"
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
      "id": "f46-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/2kB4/2P5/6b1/4K3/5P2/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "f4 Bh4",
          "di": "Tu peón va a f4. El alfil rival va a h4.",
          "hacer": [
            {
              "flecha": [
                "f3",
                "f4"
              ]
            }
          ]
        },
        {
          "san": "Kd5 Be1",
          "di": "Tu rey va a d5. El alfil rival va a e1.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "d5"
              ]
            }
          ]
        },
        {
          "san": "Ke6 Bh4",
          "di": "Tu rey va a e6. El alfil rival va a h4.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "e6"
              ]
            }
          ]
        },
        {
          "san": "f5 Kd8",
          "di": "Tu peón va a f5. El rey rival va a d8.",
          "hacer": [
            {
              "flecha": [
                "f4",
                "f5"
              ]
            }
          ]
        },
        {
          "san": "f6 Bg5",
          "di": "Tu peón va a f6. El alfil rival va a g5.",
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
          "san": "Kf5 Bh6",
          "di": "Tu rey va a f5. El alfil rival va a h6.",
          "hacer": [
            {
              "flecha": [
                "e6",
                "f5"
              ]
            }
          ]
        },
        {
          "san": "Kg6 Bf8",
          "di": "Tu rey va a g6. El alfil rival va a f8.",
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
          "san": "Kf7 Bh6",
          "di": "Tu rey va a f7. El alfil rival va a h6.",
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
          "san": "Kg8",
          "di": "Tu rey va a g8. Primero el peón lejano, después cruza con el rey.",
          "hacer": [
            {
              "flecha": [
                "f7",
                "g8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f46-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/2kB4/2P5/6b1/4K3/5P2/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
