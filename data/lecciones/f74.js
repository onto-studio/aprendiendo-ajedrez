// Final 74: Peones unidos bloqueados. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f74",
  "numero": 74,
  "titulo": "Peones unidos bloqueados",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peones unidos bloqueados",
      "texto": "Parece increíble: dos peones unidos pueden no ganar.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/r5kP/6P1/1R3K2/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Tus peones unidos están frenados por su rey.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "g6"
              ],
              "tipo": "x"
            },
            {
              "flecha": [
                "g5",
                "g6"
              ]
            },
            {
              "flecha": [
                "h6",
                "h7"
              ]
            }
          ]
        },
        {
          "di": "Su torre vigila la sexta fila y puede dar jaques.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:a6-f6",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Si te apresuras, pierdes un peón.",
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
                "h6"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: si la torre rival ataca bien, no hay forma de pasar.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "b4",
                "d4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f74-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/8/r5kP/6P1/1R3K2/8/8/8 w - - 0 1",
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
      "id": "f74-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/r5kP/6P1/1R3K2/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rd4 Rb6",
          "di": "Tu torre va a d4. La torre rival va a b6.",
          "hacer": [
            {
              "flecha": [
                "b4",
                "d4"
              ]
            }
          ]
        },
        {
          "san": "Rd8 Rb4+",
          "di": "Tu torre va a d8. La torre rival va a b4 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "d4",
                "d8"
              ]
            }
          ]
        },
        {
          "san": "Ke5 Rb7",
          "di": "Tu rey va a e5. La torre rival va a b7.",
          "hacer": [
            {
              "flecha": [
                "f4",
                "e5"
              ]
            }
          ]
        },
        {
          "san": "Rg8+ Kh7",
          "di": "Tu torre va a g8 y da jaque. El rey rival va a h7.",
          "hacer": [
            {
              "flecha": [
                "d8",
                "g8"
              ]
            }
          ]
        },
        {
          "san": "Re8 Kg6",
          "di": "Tu torre va a e8. El rey rival va a g6.",
          "hacer": [
            {
              "flecha": [
                "g8",
                "e8"
              ]
            }
          ]
        },
        {
          "san": "Kf4 Rb4+",
          "di": "Tu rey va a f4. La torre rival va a b4 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "e5",
                "f4"
              ]
            }
          ]
        },
        {
          "san": "Ke5 Rb7",
          "di": "Tu rey va a e5. La torre rival va a b7. Si la torre rival ataca bien, no hay forma de pasar.",
          "hacer": [
            {
              "flecha": [
                "f4",
                "e5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f74-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/r5kP/6P1/1R3K2/8/8/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
