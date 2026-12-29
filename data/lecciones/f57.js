// Final 57: La torre que da jaques de lejos. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f57",
  "numero": 57,
  "titulo": "La torre que da jaques de lejos",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "La torre que da jaques de lejos",
      "texto": "Si la torre que defiende está lejos, en la orilla, hay tablas.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "r7/3RK1k1/4P3/8/8/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su torre está lejos de tu rey: tiene sitio para dar jaques.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a8",
                "e8"
              ]
            }
          ]
        },
        {
          "di": "Si la tapas, ella da jaque de lado.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "d7",
                "d8"
              ]
            },
            {
              "mover": [
                "a8",
                "a7"
              ]
            },
            {
              "flecha": [
                "a7",
                "e7"
              ]
            }
          ]
        },
        {
          "di": "Toda esta distancia es la que la salva.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "b7",
                "c7",
                "d7"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: fíjate cómo defiende el rival: guarda la distancia.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d7",
                "d8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f57-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "r7/3RK1k1/4P3/8/8/8/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "e8"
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
      "id": "f57-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "r7/3RK1k1/4P3/8/8/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rd8 Ra7+",
          "di": "Tu torre va a d8. La torre rival va a a7 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "d7",
                "d8"
              ]
            }
          ]
        },
        {
          "san": "Rd7 Ra8",
          "di": "Tu torre va a d7. La torre rival va a a8.",
          "hacer": [
            {
              "flecha": [
                "d8",
                "d7"
              ]
            }
          ]
        },
        {
          "san": "Rd6 Kg6",
          "di": "Tu torre va a d6. El rey rival va a g6.",
          "hacer": [
            {
              "flecha": [
                "d7",
                "d6"
              ]
            }
          ]
        },
        {
          "san": "Rd7 Kg7",
          "di": "Tu torre va a d7. El rey rival va a g7.",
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
          "san": "Rc7 Kg6",
          "di": "Tu torre va a c7. El rey rival va a g6. Fíjate cómo defiende el rival: guarda la distancia.",
          "hacer": [
            {
              "flecha": [
                "d7",
                "c7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f57-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "r7/3RK1k1/4P3/8/8/8/8/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
