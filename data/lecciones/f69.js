// Final 69: Dos peones centrales. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f69",
  "numero": 69,
  "titulo": "Dos peones centrales",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Dos peones centrales",
      "texto": "Dos peones centrales y unidos ganan si avanzan bien apoyados.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "3k4/6R1/7r/2KP4/3P4/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Dos peones centrales y juntos.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "d4",
                "d5"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Tu torre en la fila 7 le corta el paso al rey.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:a7-h7",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Mejora la torre y avanza d6 cuando esté protegido.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "g7",
                "b7"
              ]
            },
            {
              "mover": [
                "h6",
                "g6"
              ]
            },
            {
              "mover": [
                "b7",
                "b6"
              ]
            },
            {
              "mover": [
                "g6",
                "g4"
              ]
            },
            {
              "mover": [
                "d5",
                "d6"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: corta al rey rival y avanza con orden.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "g7",
                "b7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f69-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "3k4/6R1/7r/2KP4/3P4/8/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "d8"
          ]
        },
        "solucion": [
          "d8"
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
      "id": "f69-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "3k4/6R1/7r/2KP4/3P4/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rb7 Rg6",
          "di": "Tu torre va a b7. La torre rival va a g6.",
          "hacer": [
            {
              "flecha": [
                "g7",
                "b7"
              ]
            }
          ]
        },
        {
          "san": "Rb6 Rg4",
          "di": "Tu torre va a b6. La torre rival va a g4.",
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
          "san": "d6 Rg1",
          "di": "Tu peón va a d6. La torre rival va a g1.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "d6"
              ]
            }
          ]
        },
        {
          "san": "Kc6 Rc1+",
          "di": "Tu rey va a c6. La torre rival va a c1 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "c5",
                "c6"
              ]
            }
          ]
        },
        {
          "san": "Kd5 Rh1",
          "di": "Tu rey va a d5. La torre rival va a h1.",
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
          "san": "Rb8+ Kd7",
          "di": "Tu torre va a b8 y da jaque. El rey rival va a d7.",
          "hacer": [
            {
              "flecha": [
                "b6",
                "b8"
              ]
            }
          ]
        },
        {
          "san": "Rb7+ Kd8",
          "di": "Tu torre va a b7 y da jaque. El rey rival va a d8.",
          "hacer": [
            {
              "flecha": [
                "b8",
                "b7"
              ]
            }
          ]
        },
        {
          "san": "d7 Rh5+",
          "di": "Tu peón va a d7. La torre rival va a h5 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "d6",
                "d7"
              ]
            }
          ]
        },
        {
          "san": "Kc6 Rh6+",
          "di": "Tu rey va a c6. La torre rival va a h6 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "c6"
              ]
            }
          ]
        },
        {
          "san": "Kc5 Rh5+",
          "di": "Tu rey va a c5. La torre rival va a h5 y da jaque. Corta al rey rival y avanza con orden.",
          "hacer": [
            {
              "flecha": [
                "c6",
                "c5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f69-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "3k4/6R1/7r/2KP4/3P4/8/8/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
