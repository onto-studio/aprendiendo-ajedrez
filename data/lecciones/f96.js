// Final 96: Torre contra torre y alfil. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f96",
  "numero": 96,
  "titulo": "Torre contra torre y alfil",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Torre contra torre y alfil",
      "texto": "Tu torre y tu rey pueden formar un escudo contra torre y alfil.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/4R3/8/7K/3k4/7b/6r1/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Tu rey está en la orilla: cuidado con los jaques.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "h5"
              ],
              "tipo": "sol"
            },
            {
              "flecha": [
                "g2",
                "h2"
              ]
            }
          ]
        },
        {
          "di": "Súbelo a h6 y ofrece cambiar torres en g7.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h5",
                "h6"
              ]
            },
            {
              "mover": [
                "h3",
                "f5"
              ]
            },
            {
              "mover": [
                "e7",
                "g7"
              ]
            }
          ]
        },
        {
          "di": "Si se cambian, un alfil solo no puede ganar.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h5",
                "h6"
              ]
            },
            {
              "mover": [
                "h3",
                "f5"
              ]
            },
            {
              "mover": [
                "e7",
                "g7"
              ]
            },
            {
              "flecha": [
                "g7",
                "g2"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: no te dejes encerrar y tapa los jaques.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h5",
                "h6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f96-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/4R3/8/7K/3k4/7b/6r1/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "d4"
          ]
        },
        "solucion": [
          "d4"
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
      "id": "f96-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/4R3/8/7K/3k4/7b/6r1/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kh6 Bf5",
          "di": "Tu rey va a h6. El alfil rival va a f5.",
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
          "san": "Rg7 Rh2+",
          "di": "Tu torre va a g7. La torre rival va a h2 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "e7",
                "g7"
              ]
            }
          ]
        },
        {
          "san": "Kg5 Ke5",
          "di": "Tu rey va a g5. El rey rival va a e5.",
          "hacer": [
            {
              "flecha": [
                "h6",
                "g5"
              ]
            }
          ]
        },
        {
          "san": "Re7+ Kd4",
          "di": "Tu torre va a e7 y da jaque. El rey rival va a d4. No te dejes encerrar y tapa los jaques.",
          "hacer": [
            {
              "flecha": [
                "g7",
                "e7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f96-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/4R3/8/7K/3k4/7b/6r1/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
