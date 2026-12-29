// Final 90: Peón pasado alejado. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f90",
  "numero": 90,
  "titulo": "Peón pasado alejado",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peón pasado alejado",
      "texto": "El peón más lejano sirve de señuelo.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/3k4/1p2p3/1P2K3/8/7P/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Tu peón h está lejos de todos.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h2",
                "h8"
              ]
            }
          ]
        },
        {
          "di": "Avánzalo: su rey tiene que ir a buscarlo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h2",
                "h4"
              ]
            },
            {
              "mover": [
                "d6",
                "e6"
              ]
            },
            {
              "mover": [
                "h4",
                "h5"
              ]
            },
            {
              "mover": [
                "e6",
                "f6"
              ]
            },
            {
              "mover": [
                "h5",
                "h6"
              ]
            },
            {
              "mover": [
                "f6",
                "g6"
              ]
            }
          ]
        },
        {
          "di": "Mientras tanto tu rey come los peones del otro lado.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "e5",
                "b5"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Recuerda: empújalo y lleva tu rey al otro lado.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h2",
                "h4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f90-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/8/3k4/1p2p3/1P2K3/8/7P/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "b1",
            "b8",
            "e1"
          ]
        },
        "solucion": [
          "b1"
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
      "id": "f90-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/3k4/1p2p3/1P2K3/8/7P/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "h4 Ke6",
          "di": "Tu peón va a h4. El rey rival va a e6.",
          "hacer": [
            {
              "flecha": [
                "h2",
                "h4"
              ]
            }
          ]
        },
        {
          "san": "h5 Kf6",
          "di": "Tu peón va a h5. El rey rival va a f6.",
          "hacer": [
            {
              "flecha": [
                "h4",
                "h5"
              ]
            }
          ]
        },
        {
          "san": "h6 Kg6",
          "di": "Tu peón va a h6. El rey rival va a g6.",
          "hacer": [
            {
              "flecha": [
                "h5",
                "h6"
              ]
            }
          ]
        },
        {
          "san": "Kxe5 Kxh6",
          "di": "Tu rey come en e5. El rey rival come en h6.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "e5"
              ]
            }
          ]
        },
        {
          "san": "Kd5 Kg6",
          "di": "Tu rey va a d5. El rey rival va a g6.",
          "hacer": [
            {
              "flecha": [
                "e5",
                "d5"
              ]
            }
          ]
        },
        {
          "san": "Kc5 Kf6",
          "di": "Tu rey va a c5. El rey rival va a f6.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "c5"
              ]
            }
          ]
        },
        {
          "san": "Kxb5 Ke7",
          "di": "Tu rey come en b5. El rey rival va a e7.",
          "hacer": [
            {
              "flecha": [
                "c5",
                "b5"
              ]
            }
          ]
        },
        {
          "san": "Kc6",
          "di": "Tu rey va a c6. Empújalo y lleva tu rey al otro lado.",
          "hacer": [
            {
              "flecha": [
                "b5",
                "c6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f90-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/3k4/1p2p3/1P2K3/8/7P/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
