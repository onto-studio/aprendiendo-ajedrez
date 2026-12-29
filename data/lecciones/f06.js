// Final 6: Torre contra alfil: rincón malo. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f06",
  "numero": 6,
  "titulo": "Torre contra alfil: rincón malo",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Torre contra alfil: rincón malo",
      "texto": "Si el rey rival está en el rincón del color de su alfil, la torre gana.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "6k1/5R2/6K1/8/8/8/8/6b1 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Su alfil solo pisa casillas oscuras, como la esquina h8.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:a7-g1",
              "tipo": "luz"
            },
            {
              "marcar": [
                "h8"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Su rey está junto a un rincón de ese color: está en peligro.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "g8",
                "h8"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Tu rey en g6 le quita f7, g7 y h7.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "f7",
                "g7",
                "h7"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: ataca al alfil hasta que no tenga dónde taparse bien.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f7",
                "f1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f06-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "6k1/5R2/6K1/8/8/8/8/6b1 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "g8"
          ]
        },
        "solucion": [
          "g8"
        ],
        "enunciado": "Toca el rey rival: es al que tienes que vigilar.",
        "explicacion": "Muy bien: ese es el rey rival.",
        "pistas": {
          "toca-otra": "Mira bien el tablero y prueba otra casilla."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f06-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "6k1/5R2/6K1/8/8/8/8/6b1 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rf1 Bh2",
          "di": "Tu torre va a f1. El alfil rival va a h2.",
          "hacer": [
            {
              "flecha": [
                "f7",
                "f1"
              ]
            }
          ]
        },
        {
          "san": "Rh1 Bg3",
          "di": "Tu torre va a h1. El alfil rival va a g3.",
          "hacer": [
            {
              "flecha": [
                "f1",
                "h1"
              ]
            }
          ]
        },
        {
          "san": "Rg1 Bh2",
          "di": "Tu torre va a g1. El alfil rival va a h2.",
          "hacer": [
            {
              "flecha": [
                "h1",
                "g1"
              ]
            }
          ]
        },
        {
          "san": "Rg2 Bd6",
          "di": "Tu torre va a g2. El alfil rival va a d6.",
          "hacer": [
            {
              "flecha": [
                "g1",
                "g2"
              ]
            }
          ]
        },
        {
          "san": "Rd2 Be7",
          "di": "Tu torre va a d2. El alfil rival va a e7.",
          "hacer": [
            {
              "flecha": [
                "g2",
                "d2"
              ]
            }
          ]
        },
        {
          "san": "Rc2 Bf8",
          "di": "Tu torre va a c2. El alfil rival va a f8.",
          "hacer": [
            {
              "flecha": [
                "d2",
                "c2"
              ]
            }
          ]
        },
        {
          "san": "Rc8",
          "di": "Tu torre va a c8. Ataca al alfil hasta que no tenga dónde taparse bien.",
          "hacer": [
            {
              "flecha": [
                "c2",
                "c8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f06-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "6k1/5R2/6K1/8/8/8/8/6b1 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
