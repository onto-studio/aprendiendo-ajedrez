// Final 42: Alfiles distintos: peones en quinta. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f42",
  "numero": 42,
  "titulo": "Alfiles distintos: peones en quinta",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Alfiles distintos: peones en quinta",
      "texto": "Antes de avanzar hay que colocar bien el rey y el alfil.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/4k3/8/4PP2/4K3/1b6/3B4/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "No empujes todavía: primero mejora tu rey y tu alfil.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "g5",
                "h4"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "El rey se mete por el costado: h6, g7, f6.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "h6",
                "g7",
                "f6"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recién entonces avanza e6.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e5",
                "e6"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: busca el momento exacto para empujar.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d2",
                "g5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f42-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/4k3/8/4PP2/4K3/1b6/3B4/8 w - - 0 1",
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
      "id": "f42-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/4k3/8/4PP2/4K3/1b6/3B4/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Bg5+ Kd7",
          "di": "Tu alfil va a g5 y da jaque. El rey rival va a d7.",
          "hacer": [
            {
              "flecha": [
                "d2",
                "g5"
              ]
            }
          ]
        },
        {
          "san": "Kf4 Ba2",
          "di": "Tu rey va a f4. El alfil rival va a a2.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "f4"
              ]
            }
          ]
        },
        {
          "san": "Bh4 Bf7",
          "di": "Tu alfil va a h4. El alfil rival va a f7.",
          "hacer": [
            {
              "flecha": [
                "g5",
                "h4"
              ]
            }
          ]
        },
        {
          "san": "Kg5 Ke7",
          "di": "Tu rey va a g5. El rey rival va a e7.",
          "hacer": [
            {
              "flecha": [
                "f4",
                "g5"
              ]
            }
          ]
        },
        {
          "san": "Kh6+ Kd7",
          "di": "Tu rey va a h6 y da jaque. El rey rival va a d7.",
          "hacer": [
            {
              "flecha": [
                "g5",
                "h6"
              ]
            }
          ]
        },
        {
          "san": "Kg7 Bd5",
          "di": "Tu rey va a g7. El alfil rival va a d5.",
          "hacer": [
            {
              "flecha": [
                "h6",
                "g7"
              ]
            }
          ]
        },
        {
          "san": "Kf6 Bb3",
          "di": "Tu rey va a f6. El alfil rival va a b3.",
          "hacer": [
            {
              "flecha": [
                "g7",
                "f6"
              ]
            }
          ]
        },
        {
          "san": "e6+ Ke8",
          "di": "Tu peón va a e6 y da jaque. El rey rival va a e8.",
          "hacer": [
            {
              "flecha": [
                "e5",
                "e6"
              ]
            }
          ]
        },
        {
          "san": "Ke5",
          "di": "Tu rey va a e5. Busca el momento exacto para empujar.",
          "hacer": [
            {
              "flecha": [
                "f6",
                "e5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f42-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/4k3/8/4PP2/4K3/1b6/3B4/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
