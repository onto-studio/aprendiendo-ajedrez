// Final 55: Peón de caballo: la primera fila. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f55",
  "numero": 55,
  "titulo": "Peón de caballo: la primera fila",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peón de caballo: la primera fila",
      "texto": "Contra el peón de caballo, la torre defensora aguanta en su primera fila.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "1k6/7R/8/KP6/8/8/8/2r5 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su rey está delante de tu peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "b8"
              ],
              "tipo": "x"
            },
            {
              "flecha": [
                "b5",
                "b8"
              ]
            }
          ]
        },
        {
          "di": "Si tu rey avanza, su torre se va a la primera fila de su lado.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "a5",
                "a6"
              ]
            },
            {
              "mover": [
                "c1",
                "c8"
              ]
            },
            {
              "marcar": "linea:a8-h8",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Desde ahí no deja pasar a tu rey: son tablas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "a5",
                "a6"
              ]
            },
            {
              "mover": [
                "c1",
                "c8"
              ]
            },
            {
              "mover": [
                "b5",
                "b6"
              ]
            },
            {
              "mover": [
                "c8",
                "f8"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: aquí no se puede ganar: fíjate cómo se defiende.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a5",
                "a6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f55-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "1k6/7R/8/KP6/8/8/8/2r5 w - - 0 1",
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
      "id": "f55-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "1k6/7R/8/KP6/8/8/8/2r5 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Ka6 Rc8",
          "di": "Tu rey va a a6. La torre rival va a c8.",
          "hacer": [
            {
              "flecha": [
                "a5",
                "a6"
              ]
            }
          ]
        },
        {
          "san": "b6 Rf8",
          "di": "Tu peón va a b6. La torre rival va a f8.",
          "hacer": [
            {
              "flecha": [
                "b5",
                "b6"
              ]
            }
          ]
        },
        {
          "san": "Rb7+ Ka8",
          "di": "Tu torre va a b7 y da jaque. El rey rival va a a8.",
          "hacer": [
            {
              "flecha": [
                "h7",
                "b7"
              ]
            }
          ]
        },
        {
          "san": "Ra7+ Kb8",
          "di": "Tu torre va a a7 y da jaque. El rey rival va a b8.",
          "hacer": [
            {
              "flecha": [
                "b7",
                "a7"
              ]
            }
          ]
        },
        {
          "san": "Rh7 Rg8",
          "di": "Tu torre va a h7. La torre rival va a g8. Aquí no se puede ganar: fíjate cómo se defiende.",
          "hacer": [
            {
              "flecha": [
                "a7",
                "h7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f55-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "1k6/7R/8/KP6/8/8/8/2r5 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
